// FILE: backend/src/middleware/upload.js

const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Cloudinary storage
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    const folder = file.fieldname === 'video' ? 'kverse/videos' : 'kverse/images';
    const resourceType = file.mimetype.startsWith('video') ? 'video' : 'image';
    
    return {
      folder: folder,
      resource_type: resourceType,
      allowed_formats: resourceType === 'video' ? ['mp4', 'mov', 'avi'] : ['jpg', 'png', 'jpeg', 'gif'],
      transformation: resourceType === 'image' ? [
        { width: 1000, height: 1000, crop: 'limit' }
      ] : undefined
    };
  }
});

// File filter
const fileFilter = (req, file, cb) => {
  // Accept images and videos
  if (file.mimetype.startsWith('image') || file.mimetype.startsWith('video')) {
    cb(null, true);
  } else {
    cb(new Error('Only images and videos are allowed'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 100 * 1024 * 1024 // 100MB max
  }
});

module.exports = upload;