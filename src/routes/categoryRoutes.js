import { Router } from 'express';
import * as c from '../controllers/categoryController.js';
import { protect, allow } from '../middleware/auth.js';
const router = Router();
router.get('/', c.list);
router.post('/', protect, allow('super_admin','administrator','editor'), c.create);
router.put('/:id', protect, allow('super_admin','administrator','editor'), c.update);
router.delete('/:id', protect, allow('super_admin','administrator'), c.remove);
export default router;
