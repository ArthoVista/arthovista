const path = require('path');

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
]);

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

function getImageKitConfig() {
  return {
    publicKey: (process.env.IMAGEKIT_PUBLIC_KEY || '').trim(),
    privateKey: (process.env.IMAGEKIT_PRIVATE_KEY || '').trim(),
    urlEndpoint: (process.env.IMAGEKIT_URL_ENDPOINT || '').trim(),
    blogFolder: (process.env.IMAGEKIT_BLOG_FOLDER || '/arthovista/blogs').trim(),
  };
}

function isImageKitConfigured() {
  const cfg = getImageKitConfig();
  return Boolean(cfg.publicKey && cfg.privateKey && cfg.urlEndpoint);
}

function createServiceError(message, statusCode = 500) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

function sanitizeFileName(originalname) {
  const ext = path.extname(originalname || '').toLowerCase() || '.jpg';
  const base = path
    .basename(originalname || 'blog-image', ext)
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'blog-image';
  return `${base}-${Date.now()}${ext}`;
}

async function uploadBlogImage({ buffer, originalname, mimetype, folder }) {
  if (!isImageKitConfigured()) {
    throw createServiceError(
      'ImageKit is not configured. Set IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, and IMAGEKIT_URL_ENDPOINT.',
      503
    );
  }

  if (!buffer || !Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw createServiceError('Please select a valid image file.', 400);
  }

  if (!ALLOWED_MIME_TYPES.has(mimetype)) {
    throw createServiceError(
      'Unsupported image format. Please upload JPG, PNG, WebP, GIF, or AVIF.',
      400
    );
  }

  if (buffer.length > MAX_IMAGE_BYTES) {
    throw createServiceError('Image exceeds the 5 MB size limit.', 400);
  }

  const cfg = getImageKitConfig();
  const form = new FormData();
  const blob = new Blob([buffer], { type: mimetype });
  form.append('file', blob, sanitizeFileName(originalname));
  form.append('fileName', sanitizeFileName(originalname));
  form.append('folder', folder || cfg.blogFolder);
  form.append('useUniqueFileName', 'true');

  const basicAuth = Buffer.from(`${cfg.privateKey}:`).toString('base64');

  const response = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basicAuth}`,
    },
    body: form,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data?.url || !data?.fileId) {
    throw createServiceError(
      data?.message || 'ImageKit upload failed. Please try again.',
      response.status >= 400 && response.status < 500 ? 400 : 502
    );
  }

  return {
    url: data.url,
    fileId: data.fileId,
    name: data.name || '',
    width: data.width || null,
    height: data.height || null,
  };
}

module.exports = {
  ALLOWED_MIME_TYPES,
  MAX_IMAGE_BYTES,
  getImageKitConfig,
  isImageKitConfigured,
  uploadBlogImage,
};
