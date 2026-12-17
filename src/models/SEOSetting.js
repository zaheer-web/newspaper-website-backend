import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  key: { type: String, unique: true, default: 'global' },
  siteTitle: { type: String, default: 'THE NEWS DESK | Latest News and Updates' },
  siteDescription: { type: String, default: 'Read the latest news, analysis and perspectives from THE NEWS DESK.' },
  siteUrl: { type: String, default: 'http://localhost:5173' },
  defaultOgImage: { type: String, default: '' },
  twitterHandle: { type: String, default: '' },
  robotsIndex: { type: Boolean, default: true },
  robotsFollow: { type: Boolean, default: true }
}, { timestamps: true });
export default mongoose.model('SEOSetting', schema);
