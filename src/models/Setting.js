import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  key: { type: String, unique: true, default: 'global' },
  siteName: { type: String, default: 'THE NEWS DESK' },
  tagline: { type: String, default: 'Independent journalism. Informed perspectives.' },
  logo: { url: String, publicId: String },
  primaryColor: { type: String, default: '#b91c1c' },
  secondaryColor: { type: String, default: '#111827' },
  footerText: { type: String, default: '© THE NEWS DESK. All rights reserved.' },
  social: { facebook: String, instagram: String, linkedin: String, x: String, youtube: String },
  breakingTicker: { type: Boolean, default: true }
}, { timestamps: true });
export default mongoose.model('Setting', schema);
