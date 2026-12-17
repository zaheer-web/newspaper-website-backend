import { Router } from 'express';
import SEOSetting from '../models/SEOSetting.js';
import Article from '../models/Article.js';
import Category from '../models/Category.js';
import { protect, allow } from '../middleware/auth.js';
const router = Router();
const defaults = { siteTitle: 'THE NEWS DESK | Latest News and Updates', siteDescription: 'Read the latest news, analysis and perspectives from THE NEWS DESK.', siteUrl: process.env.SITE_URL || 'http://localhost:5173', defaultOgImage: '', twitterHandle: '', robotsIndex: true, robotsFollow: true };
router.get('/public', async (req, res) => {
  let settings = await SEOSetting.findOne({ key: 'global' });
  if (!settings) settings = await SEOSetting.create({ ...defaults, key: 'global' });
  res.json({ settings });
});
router.get('/settings', protect, allow('super_admin','administrator'), async (req, res) => {
  let settings = await SEOSetting.findOne({ key: 'global' });
  if (!settings) settings = await SEOSetting.create({ ...defaults, key: 'global' });
  res.json({ settings });
});
router.put('/settings', protect, allow('super_admin','administrator'), async (req, res) => {
  const allowed = ['siteTitle','siteDescription','siteUrl','defaultOgImage','twitterHandle','robotsIndex','robotsFollow'];
  const update = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  const settings = await SEOSetting.findOneAndUpdate({ key: 'global' }, { $set: update, $setOnInsert: { key: 'global' } }, { new: true, upsert: true, runValidators: true });
  res.json({ settings });
});
router.get('/sitemap.xml', async (req, res) => {
  const [articles, categories, seo] = await Promise.all([
    Article.find({ status: 'published', publishedAt: { $lte: new Date() } }).select('slug updatedAt publishedAt'),
    Category.find({ enabled: true }).select('slug updatedAt'),
    SEOSetting.findOne({ key: 'global' })
  ]);
  const base = (seo?.siteUrl || process.env.SITE_URL || 'http://localhost:5173').replace(/\/$/, '');
  const urls = [
    `<url><loc>${base}/</loc></url>`,
    ...categories.map(c => `<url><loc>${base}/category/${encodeURIComponent(c.slug)}</loc><lastmod>${new Date(c.updatedAt).toISOString()}</lastmod></url>`),
    ...articles.map(a => `<url><loc>${base}/article/${encodeURIComponent(a.slug)}</loc><lastmod>${new Date(a.updatedAt).toISOString()}</lastmod></url>`)
  ].join('');
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
});
router.get('/robots.txt', async (req, res) => {
  const seo = await SEOSetting.findOne({ key: 'global' });
  const base = (seo?.siteUrl || process.env.SITE_URL || 'http://localhost:5173').replace(/\/$/, '');
  const disallow = seo?.robotsIndex === false ? '/' : '/admin/';
  res.type('text/plain').send(`User-agent: *\n${seo?.robotsIndex === false ? `Disallow: /` : `Allow: /\nDisallow: ${disallow}`}\nSitemap: ${base}/api/seo/sitemap.xml\n`);
});
export default router;
