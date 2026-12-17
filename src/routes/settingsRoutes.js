import { Router } from 'express';
import Setting from '../models/Setting.js';
import { protect, allow } from '../middleware/auth.js';
const router = Router();
router.get('/public', async (req, res) => {
  let settings = await Setting.findOne({ key: 'global' });
  if (!settings) settings = await Setting.create({});
  res.json({ settings });
});
router.put('/', protect, allow('super_admin','administrator'), async (req, res) => {
  const settings = await Setting.findOneAndUpdate({ key: 'global' }, req.body, { new: true, upsert: true, runValidators: true });
  res.json({ settings });
});
export default router;
