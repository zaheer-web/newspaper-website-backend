import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import Article from '../models/Article.js';
import Category from '../models/Category.js';
import User from '../models/User.js';
const router = Router();
router.get('/', protect, async (req, res) => {
  const [articles, published, drafts, categories, users, recent] = await Promise.all([
    Article.countDocuments(), Article.countDocuments({ status: 'published' }),
    Article.countDocuments({ status: 'draft' }), Category.countDocuments(),
    User.countDocuments(), Article.find().sort({ updatedAt: -1 }).limit(6).select('title status updatedAt')
  ]);
  res.json({ stats: { articles, published, drafts, categories, users }, recent });
});
export default router;
