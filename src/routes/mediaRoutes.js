import { Router } from 'express';
import multer from 'multer';
import cloudinary from '../config/cloudinary.js';
import { protect, allow } from '../middleware/auth.js';
const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 8 * 1024 * 1024 }, fileFilter: (req, file, cb) => {
  cb(null, /^image\/(jpeg|png|webp|gif)$/.test(file.mimetype));
}});
router.post('/image', protect, allow('super_admin','administrator','editor','author'), upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'Choose a valid image (JPG, PNG, WEBP or GIF)' });
    if (!process.env.CLOUDINARY_CLOUD_NAME) return res.status(503).json({ message: 'Cloudinary is not configured in backend/.env' });
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream({ folder: 'the-news-desk', resource_type: 'image' }, (err, value) => err ? reject(err) : resolve(value));
      stream.end(req.file.buffer);
    });
    res.status(201).json({ media: { url: result.secure_url, publicId: result.public_id, width: result.width, height: result.height, format: result.format } });
  } catch (e) { next(e); }
});
export default router;
