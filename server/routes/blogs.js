const express = require('express');
const multer = require('multer');
const router = express.Router();
const Blog = require('../models/Blog');
const { protect, authorize, isOptionalAdminOrManager } = require('../middleware/auth');
const { buildSafeSearchRegex } = require('../utils/regex');
const {
  ALLOWED_MIME_TYPES,
  MAX_IMAGE_BYTES,
  uploadBlogImage,
} = require('../services/imagekitService');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_BYTES },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      return cb(new Error('Unsupported image format. Please upload JPG, PNG, WebP, GIF, or AVIF.'));
    }
    cb(null, true);
  },
});

// @route   POST /api/blogs/upload-image
// @desc    Upload a featured or inline blog image to ImageKit
// @access  Private (Admin / Manager)
router.post(
  '/upload-image',
  protect,
  authorize('Admin', 'Manager'),
  (req, res, next) => {
    upload.single('image')(req, res, (err) => {
      if (err) {
        const message =
          err.code === 'LIMIT_FILE_SIZE'
            ? 'Image exceeds the 5 MB size limit.'
            : err.message || 'Invalid image upload.';
        return res.status(400).json({ success: false, message });
      }
      next();
    });
  },
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, message: 'No image file provided.' });
      }

      const uploaded = await uploadBlogImage({
        buffer: req.file.buffer,
        originalname: req.file.originalname,
        mimetype: req.file.mimetype,
      });

      return res.status(200).json({
        success: true,
        data: uploaded,
      });
    } catch (err) {
      const status = err.statusCode || 500;
      console.error('Blog image upload error:', err.message);
      return res.status(status).json({
        success: false,
        message: err.message || 'Failed to upload image to ImageKit.',
      });
    }
  }
);

// @route   GET /api/blogs
// @desc    Get all published blogs (with category filter and search)
// @access  Public
router.get('/', async (req, res, next) => {
  try {
    const { category, search, status } = req.query;
    const query = {};

    // Filter by status: only authenticated Admins/Managers can query non-published blogs
    const canViewNonPublished = await isOptionalAdminOrManager(req);

    if (canViewNonPublished && status) {
      if (status !== 'All') {
        query.status = status;
      }
    } else {
      query.status = 'Published';
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search) {
      const { regex, error, statusCode } = buildSafeSearchRegex(search);
      if (error) {
        return res.status(statusCode || 400).json({
          success: false,
          message: error,
        });
      }
      if (regex) {
        query.$or = [
          { title: regex },
          { excerpt: regex },
          { category: regex },
          { keywords: regex }
        ];
      }
    }

    const blogs = await Blog.find(query)
      .sort({ createdAt: -1 })
      .populate('createdBy', 'fullName designation');

    res.status(200).json({
      success: true,
      count: blogs.length,
      data: blogs
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/blogs/:slugOrId
// @desc    Get single blog by slug or ID
// @access  Public
router.get('/:slugOrId', async (req, res, next) => {
  try {
    const { slugOrId } = req.params;
    let blog = await Blog.findOne({ slug: slugOrId }).populate('createdBy', 'fullName designation');

    if (!blog && slugOrId.match(/^[0-9a-fA-F]{24}$/)) {
      blog = await Blog.findById(slugOrId).populate('createdBy', 'fullName designation');
    }

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog article not found'
      });
    }

    // Increment views
    blog.views = (blog.views || 0) + 1;
    await blog.save();

    res.status(200).json({
      success: true,
      data: blog
    });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/blogs
// @desc    Create a new blog post
// @access  Private (Admin / Manager)
router.post('/', protect, authorize('Admin', 'Manager'), async (req, res, next) => {
  try {
    const {
      title,
      slug,
      category,
      readTime,
      author,
      featured,
      coverImage,
      coverImageFileId,
      coverImageAlt,
      excerpt,
      metaDescription,
      keywords,
      tableOfContents,
      sections,
      bodyHtml,
      status
    } = req.body;

    if (!title || !excerpt) {
      return res.status(400).json({
        success: false,
        message: 'Title and excerpt are required'
      });
    }

    // Generate slug from title if not provided
    const cleanSlug = (slug || title)
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();

    // Check duplicate slug
    const existing = await Blog.findOne({ slug: cleanSlug });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: `A blog with slug '${cleanSlug}' already exists. Please customize the slug.`
      });
    }

    const blog = await Blog.create({
      title,
      slug: cleanSlug,
      category: category || 'Government Schemes',
      readTime: readTime || '5 min read',
      author: author || req.user.fullName || 'ArthoVista Advisory Team',
      featured: Boolean(featured),
      coverImage: coverImage || '',
      coverImageFileId: coverImageFileId || '',
      coverImageAlt: coverImageAlt || '',
      excerpt,
      metaDescription: metaDescription || excerpt,
      keywords: Array.isArray(keywords) ? keywords : (keywords ? keywords.split(',').map(k => k.trim()) : []),
      tableOfContents: tableOfContents || [],
      sections: sections || [],
      bodyHtml: bodyHtml || '',
      status: status || 'Published',
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: 'Blog article created and published successfully!',
      data: blog
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/blogs/:id
// @desc    Update a blog post
// @access  Private (Admin / Manager)
router.put('/:id', protect, authorize('Admin', 'Manager'), async (req, res, next) => {
  try {
    let blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }

    if (req.body.slug && req.body.slug !== blog.slug) {
      const existing = await Blog.findOne({ slug: req.body.slug, _id: { $ne: req.params.id } });
      if (existing) {
        return res.status(400).json({
          success: false,
          message: 'Slug already taken by another article'
        });
      }
    }

    const updateData = { ...req.body };
    if (typeof updateData.keywords === 'string') {
      updateData.keywords = updateData.keywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean);
    }

    blog = await Blog.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      message: 'Blog updated successfully',
      data: blog
    });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/blogs/:id
// @desc    Delete a blog post
// @access  Private (Admin / Manager)
router.delete('/:id', protect, authorize('Admin', 'Manager'), async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }

    await blog.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Blog article deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
