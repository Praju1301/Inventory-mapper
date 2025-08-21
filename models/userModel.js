// const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');

// // User roles
// const ROLES = ['admin', 'user'];

// const userSchema = new mongoose.Schema({
//     username: { type: String, required: true, unique: true, lowercase: true, trim: true },
//     password: { type: String, required: true },
//     role: { type: String, enum: ROLES, default: 'user' },
//     active: { type: Boolean, default: true },
// }, { timestamps: true });

// // Password hash middleware
// userSchema.pre('save', async function (next) {
//     if (!this.isModified('password')) return next();
//     this.password = await bcrypt.hash(this.password, 10);
//     next();
// });

// userSchema.methods.comparePassword = function (candidatePwd) {
//     return bcrypt.compare(candidatePwd, this.password);
// };

// module.exports = mongoose.model('User', userSchema);

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const ROLES = ['admin', 'user'];

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ROLES, default: 'user' },
  active: { type: Boolean, default: true },
}, { timestamps: true });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function (candidatePwd) {
  return bcrypt.compare(candidatePwd, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;
