import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 180 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  shortDescription: { type: String, default: '', maxlength: 320 },
  content: { type: String, default: '' },
  featuredImage: { url: String, publicId: String, alt: String, caption: String, credit: String },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  categories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Category' }],
  tags: [{ type: String, trim: true }],
  status: { type: String, enum: ['draft','published','scheduled','archived'], default: 'draft' },
  publishedAt: Date,
  featured: { type: Boolean, default: false },
  breaking: { type: Boolean, default: false },
  trending: { type: Boolean, default: false },
  seo: {
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    canonicalUrl: { type: String, default: '' },
    ogImage: { type: String, default: '' },
    noIndex: { type: Boolean, default: false }
  },
  views: { type: Number, default: 0 }
}, { timestamps: true });
schema.index({ title: 'text', shortDescription: 'text', content: 'text', tags: 'text' });
schema.index({ status: 1, publishedAt: -1 });
schema.index({ categories: 1, status: 1, publishedAt: -1 });
export default mongoose.model('Article', schema);
