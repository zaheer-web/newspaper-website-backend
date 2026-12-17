import Category from '../models/Category.js';
import slugify from 'slugify';
export async function list(req, res) { res.json({ items: await Category.find(req.user ? {} : { enabled: true }).sort({ order: 1, name: 1 }) }); }
export async function create(req, res) {
  const data = { ...req.body, slug: slugify(req.body.slug || req.body.name, { lower: true, strict: true }) };
  res.status(201).json({ category: await Category.create(data) });
}
export async function update(req, res) {
  const data = { ...req.body };
  if (data.name || data.slug) data.slug = slugify(data.slug || data.name, { lower: true, strict: true });
  const category = await Category.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
  if (!category) return res.status(404).json({ message: 'Category not found' });
  res.json({ category });
}
export async function remove(req, res) {
  const item = await Category.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Category not found' });
  res.json({ message: 'Category deleted' });
}
