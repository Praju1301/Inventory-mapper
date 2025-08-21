// const User = require('../models/userModel');
// const jwt = require('jsonwebtoken');

// const generateToken = (user) =>
//   jwt.sign({ _id: user._id, username: user.username, role: user.role }, process.env.JWT_SECRET, {
//     expiresIn: '8h',
//   });

// const register = async (req, res, next) => {
//   try {
//     const { username, password, role } = req.body;
//     if (!username || !password)
//       return res.status(400).json({ error: 'Username and password required' });

//     const existing = await User.findOne({ username });
//     if (existing) return res.status(409).json({ error: 'Username already exists' });

//     const user = await User.create({ username, password, role });
//     res.status(201).json({ id: user._id, username: user.username, role: user.role });
//   } catch (err) {
//     next(err);
//   }
// };

// const login = async (req, res, next) => {
//   try {
//     const { username, password } = req.body;
//     const user = await User.findOne({ username });
//     if (!user || !(await user.comparePassword(password))) {
//       return res.status(401).json({ error: 'Invalid credentials' });
//     }

//     const token = generateToken(user);
//     res.json({ token, user: { id: user._id, username: user.username, role: user.role } });
//   } catch (err) {
//     next(err);
//   }
// };

// // ✅ THIS is the key fix!
// module.exports = { register, login };

import User from '../models/userModel.js';
import jwt from 'jsonwebtoken';

const generateToken = (user) =>
  jwt.sign(
    { _id: user._id, username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

const register = async (req, res, next) => {
  try {
    const { username, password, role } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const existing = await User.findOne({ username });
    if (existing) {
      return res.status(409).json({ error: 'Username already exists' });
    }

    const user = await User.create({ username, password, role });
    res.status(201).json({ id: user._id, username: user.username, role: user.role });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(user);
    res.json({ token, user: { id: user._id, username: user.username, role: user.role } });
  } catch (err) {
    next(err);
  }
};

export { register, login };
