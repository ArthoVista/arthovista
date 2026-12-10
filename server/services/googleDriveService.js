const crypto = require('crypto');
const path = require('path');

const DEFAULT_DRIVE_FOLDER_ID = '1XuHiDUKkg4m1tLFLqrgPZWYiuGPfPzgv';
const GOOGLE_OAUTH_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GOOGLE_DRIVE_UPLOAD_URL =
  'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,webViewLink&supportsAllDrives=true';
const GOOGLE_DRIVE_FILES_URL = 'https://www.googleapis.com/drive/v3/files';

function isDriveEnabled() {
  return String(process.env.GOOGLE_DRIVE_ENABLED || 'false').trim().toLowerCase() === 'true';
}

function getDriveFolderId() {
  return (process.env.GOOGLE_DRIVE_FOLDER_ID || DEFAULT_DRIVE_FOLDER_ID).trim();
}

function hasOAuthCredentials() {
  return Boolean(
    process.env.GOOGLE_DRIVE_CLIENT_ID &&
      process.env.GOOGLE_DRIVE_CLIENT_SECRET &&
      process.env.GOOGLE_DRIVE_REFRESH_TOKEN
  );
}

function getDriveStorageStatus() {
  const enabled = isDriveEnabled();
  const configured = hasOAuthCredentials();
  return {
    enabled,
    configured,
    ready: enabled && configured,
    folderId: getDriveFolderId(),
  };
}

function buildStoredFileName(fullName, originalName) {
  const ext = path.extname(originalName) || '.pdf';
  const safeApplicant = String(fullName || 'applicant')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 40);
  const safeBase = path
    .basename(originalName, ext)
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 40);
  return `${safeApplicant}_${safeBase}_${Date.now()}${ext}`;
}

async function getOAuthAccessToken() {
  if (!hasOAuthCredentials()) {
    throw new Error(
      'Google Drive OAuth2 credentials (GOOGLE_DRIVE_CLIENT_ID, GOOGLE_DRIVE_CLIENT_SECRET, GOOGLE_DRIVE_REFRESH_TOKEN) are not configured.'
    );
  }

  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_DRIVE_CLIENT_ID,
    client_secret: process.env.GOOGLE_DRIVE_CLIENT_SECRET,
    refresh_token: process.env.GOOGLE_DRIVE_REFRESH_TOKEN,
    grant_type: 'refresh_token',
  });

  const response = await fetch(GOOGLE_OAUTH_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.access_token) {
    throw new Error(
      data?.error_description || data?.error || 'Failed to obtain Google Drive OAuth2 access token.'
    );
  }

  return data.access_token;
}

/**
 * Uploads a resume privately to the configured Google Drive folder using the
 * official Google Drive API v3 multipart upload endpoint.
 */
async function uploadResumeToDrive(file, applicantName) {
  if (!isDriveEnabled()) {
    throw new Error('Google Drive integration is disabled (GOOGLE_DRIVE_ENABLED=false).');
  }

  const folderId = getDriveFolderId();
  const storedFileName = buildStoredFileName(applicantName, file.originalname);
  const accessToken = await getOAuthAccessToken();

  const boundary = `arthovista_drive_${crypto.randomBytes(12).toString('hex')}`;
  const metadata = JSON.stringify({
    name: storedFileName,
    parents: [folderId],
  });

  const preamble = Buffer.from(
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n--${boundary}\r\nContent-Type: ${file.mimetype}\r\n\r\n`,
    'utf8'
  );
  const epilogue = Buffer.from(`\r\n--${boundary}--`, 'utf8');
  const body = Buffer.concat([preamble, file.buffer, epilogue]);

  const response = await fetch(GOOGLE_DRIVE_UPLOAD_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': `multipart/related; boundary=${boundary}`,
    },
    body,
  });

  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.id) {
    throw new Error(data?.error?.message || 'Google Drive file upload failed.');
  }

  return {
    fileId: data.id,
    fileName: data.name || storedFileName,
    mimeType: data.mimeType || file.mimetype,
    webViewLink: data.webViewLink || '',
  };
}

/**
 * Deletes a file from Google Drive (used to clean up orphaned uploads when DB save fails).
 */
async function deleteDriveFile(fileId) {
  if (!fileId) return;

  const accessToken = await getOAuthAccessToken();
  const response = await fetch(
    `${GOOGLE_DRIVE_FILES_URL}/${encodeURIComponent(fileId)}?supportsAllDrives=true`,
    {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!response.ok && response.status !== 404) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.error?.message || `Failed to delete Drive file ${fileId}`);
  }
}

module.exports = {
  DEFAULT_DRIVE_FOLDER_ID,
  isDriveEnabled,
  getDriveFolderId,
  hasOAuthCredentials,
  getDriveStorageStatus,
  uploadResumeToDrive,
  deleteDriveFile,
};
