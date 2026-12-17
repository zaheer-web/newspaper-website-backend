import sanitizeHtml from 'sanitize-html';
import Article from '../models/Article.js';
import Category from '../models/Category.js';
import slugify from 'slugify';

const populate = q => q.populate('categories', 'name slug description').populate('author', 'name');

export async function listPublic(req, res) {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(30, Math.max(1, Number(req.query.limit) || 12));
  const filter = { status: 'published', publishedAt: { $lte: new Date() } };

  if (req.query.category) {
    const category = await Category.findOne({
      $or: [{ slug: req.query.category }, { _id: /^[a-f0-9]{24}$/i.test(req.query.category) ? req.query.category : null }]
    }).select('_id');
    if (!category) return res.json({ items: [], page, pages: 0, total: 0 });
    filter.categories = category._id;
  }
  if (req.query.q?.trim()) filter.$text = { $search: req.query.q.trim() };
  if (req.query.flag === 'featured') filter.featured = true;
  if (req.query.flag === 'trending') filter.trending = true;

  const [items, total] = await Promise.all([
    populate(Article.find(filter).sort({ featured: -1, publishedAt: -1 }).skip((page - 1) * limit).limit(limit)),
    Article.countDocuments(filter)
  ]);
  res.json({ items, page, pages: Math.ceil(total / limit), total });
}

export async function getPublic(req, res) {
  const article = await populate(Article.findOne({ slug: req.params.slug, status: 'published', publishedAt: { $lte: new Date() } }));
  if (!article) return res.status(404).json({ message: 'Article not found' });
  Article.updateOne({ _id: article._id }, { $inc: { views: 1 } }).exec();
  res.json({ article });
}

export async function listAdmin(req, res) {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = 25;
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.q) filter.title = { $regex: req.query.q, $options: 'i' };
  const [items, total] = await Promise.all([
    populate(Article.find(filter).sort({ updatedAt: -1 }).skip((page - 1) * limit).limit(limit)),
    Article.countDocuments(filter)
  ]);
  res.json({ items, page, pages: Math.ceil(total / limit), total });
}

export async function create(req, res) {
  const data = { ...req.body, author: req.user._id };
  data.slug = slugify(data.slug || data.title, { lower: true, strict: true });
  data.content = sanitizeHtml(data.content || '', { allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img','h1','h2','h3','figure','figcaption','table','thead','tbody','tr','th','td','iframe']), allowedAttributes: { a: ['href','name','target','rel'], img: ['src','alt','title','width','height'], '*': ['class'], iframe: ['src','width','height','allow','allowfullscreen','title'] }, allowedIframeHostnames: ['www.youtube.com','www.youtube-nocookie.com','player.vimeo.com'] });
  if (!data.slug) return res.status(400).json({ message: 'A valid title is required to generate the slug' });
  if (data.status === 'published' && !data.publishedAt) data.publishedAt = new Date();
  const article = await Article.create(data);
  res.status(201).json({ article });
}

export async function update(req, res) {
  const data = { ...req.body };
  if (data.title || data.slug) data.slug = slugify(data.slug || data.title, { lower: true, strict: true });
  if (data.content !== undefined) data.content = sanitizeHtml(data.content || '', { allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img','h1','h2','h3','figure','figcaption','table','thead','tbody','tr','th','td','iframe']), allowedAttributes: { a: ['href','name','target','rel'], img: ['src','alt','title','width','height'], '*': ['class'], iframe: ['src','width','height','allow','allowfullscreen','title'] }, allowedIframeHostnames: ['www.youtube.com','www.youtube-nocookie.com','player.vimeo.com'] });
  if (data.status === 'published' && !data.publishedAt) data.publishedAt = new Date();
  const article = await Article.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
  if (!article) return res.status(404).json({ message: 'Article not found' });
  res.json({ article });
}

export async function remove(req, res) {
  const article = await Article.findByIdAndDelete(req.params.id);
  if (!article) return res.status(404).json({ message: 'Article not found' });
  res.json({ message: 'Article deleted' });
}
