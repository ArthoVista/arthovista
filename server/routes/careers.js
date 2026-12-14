const express = require('express');
const path = require('path');
const multer = require('multer');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const CareerApplication = require('../models/CareerApplication');
const {
  getDriveStorageStatus,
  uploadResumeToDrive,
  deleteDriveFile,
} = require('../services/googleDriveService');
const { verifyMobileReachability } = require('../services/twilioService');

const router = express.Router();

const applyLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many applications submitted from this IP. Please try again later.',
  },
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const extAllowed = /\.(pdf|doc|docx)$/i.test(path.extname(file.originalname));
    const allowedMimes = new Set([
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ]);
    if (extAllowed && allowedMimes.has(file.mimetype)) {
      return cb(null, true);
    }
    return cb(new Error('Only PDF, DOC, or DOCX resume files are allowed (PDF preferred).'));
  },
});

router.post(
  '/apply',
  applyLimiter,
  (req, res, next) => {
    upload.single('resume')(req, res, (err) => {
      if (err) {
        return res.status(400).json({
          success: false,
          message: err.message || 'Invalid resume upload.',
        });
      }
      return next();
    });
  },
  async (req, res, next) => {
    try {
      const {
        fullName,
        email,
        phone,
        position,
        experienceLevel,
        currentLocation,
        coverLetter,
      } = req.body || {};

      if (!fullName || !email || !phone || !position || !experienceLevel || !currentLocation) {
        return res.status(400).json({
          success: false,
          message: 'Please fill in all required application fields.',
        });
      }

      const trimmedEmail = String(email).trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid email address.',
        });
      }

      const mobileCheck = await verifyMobileReachability(phone);
      if (!mobileCheck.ok) {
        return res.status(mobileCheck.statusCode || 400).json({
          success: false,
          message: mobileCheck.message,
        });
      }

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'Please attach your resume (PDF preferred).',
        });
      }

      if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
          success: false,
          message:
            'Application database is currently unavailable. Please try again shortly or email hr@arthovista.com.',
        });
      }

      const driveStatus = getDriveStorageStatus();

      if (driveStatus.enabled && !driveStatus.configured) {
        return res.status(503).json({
          success: false,
          resumeStored: false,
          resumeStorageStatus: 'not_configured',
          message:
            'Google Drive resume storage is enabled, but OAuth2 credentials are missing on the server.',
        });
      }

      let uploadedFile = null;
      let resumeStorageStatus = 'disabled';

      if (driveStatus.ready) {
        try {
          uploadedFile = await uploadResumeToDrive(req.file, fullName);
          resumeStorageStatus = 'stored_in_drive';
        } catch (uploadErr) {
          console.error('Google Drive resume upload error:', uploadErr.message);
          return res.status(502).json({
            success: false,
            resumeStored: false,
            resumeStorageStatus: 'not_configured',
            message:
              'Failed to upload resume to Google Drive. Your application was not saved; please try again.',
          });
        }
      }

      let application;
      try {
        application = await CareerApplication.create({
          fullName: String(fullName).trim(),
          email: trimmedEmail,
          phone: String(phone).trim(),
          position: String(position).trim(),
          experienceLevel: String(experienceLevel).trim(),
          currentLocation: String(currentLocation).trim(),
          coverLetter: coverLetter ? String(coverLetter).trim() : '',
          resumeDriveFileId: uploadedFile?.fileId || '',
          resumeUrl: uploadedFile?.webViewLink || '',
          resumeFileName: req.file.originalname,
          resumeMimeType: req.file.mimetype,
          resumeSize: req.file.size,
          resumeStored: Boolean(uploadedFile?.fileId),
          resumeStorageStatus,
        });
      } catch (dbErr) {
        if (uploadedFile?.fileId) {
          try {
            await deleteDriveFile(uploadedFile.fileId);
          } catch (cleanupErr) {
            console.error(
              `Failed to clean up orphaned Drive file ${uploadedFile.fileId}:`,
              cleanupErr.message
            );
          }
        }
        throw dbErr;
      }

      return res.status(201).json({
        success: true,
        id: application._id,
        resumeStored: application.resumeStored,
        resumeStorageStatus: application.resumeStorageStatus,
        resumeDriveFileId: application.resumeDriveFileId,
        message: application.resumeStored
          ? 'Thank you! Your application and resume have been saved.'
          : 'Thank you! Your application details have been saved, while Google Drive resume storage is currently disabled.',
      });
    } catch (error) {
      return next(error);
    }
  }
);

module.exports = router;
