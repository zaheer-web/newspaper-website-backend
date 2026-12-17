import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
await mongoose.connect(process.env.MONGODB_URI);
const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;
if (!email || !password || password === 'ChangeMe123!') {
  console.error('Set ADMIN_EMAIL and a strong ADMIN_PASSWORD in .env before seeding.');
  process.exit(1);
}
const existing = await User.findOne({ email });
if (existing) console.log(`Admin already exists: ${email}`);
else {
  await User.create({ name: process.env.ADMIN_NAME || 'Super Admin', email, password: await bcrypt.hash(password, 12), role: 'super_admin' });
  console.log(`Super admin created: ${email}`);
}
await mongoose.disconnect();
