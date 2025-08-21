// const jwt = require('jsonwebtoken');
// const User = require('../models/userModel');

// const protect = (req, res, next) => {
//     let token;
//     if (req.headers.authorization?.startsWith('Bearer')) {
//         token = req.headers.authorization.split(' ')[1];
//     }
//     if (!token) return res.status(401).json({ error: 'No token' });
//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         req.user = decoded;
//         next();
//     } catch {
//         res.status(401).json({ error: 'Invalid token' });
//     }
// };

// const requireRole = (role) => (req, res, next) => {
//     if (req.user && req.user.role === role) return next();
//     res.status(403).json({ error: 'Forbidden' });
// };

// // ✅ Important: export both
// module.exports = {
//   protect,
//   requireRole
// };
import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded._id).select('-password');
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

const requireRole = (role) => (req, res, next) => {
  if (req.user?.role !== role) {
    return res.status(403).json({ error: 'Access denied' });
  }
  next();
};

export { protect, requireRole };
