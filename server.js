// console.log('Starting server...');
// require('dotenv').config();
// const express = require('express');
// const connectDB = require('./config/db');
// const errorHandler = require('./middleware/errorMiddleware');

// const app = express();

// app.use(express.json());

// // Connect to MongoDB
// connectDB();

// // 🔍 Add debug logs
// console.log('authRoutes:', require('./routes/authRoutes'));
// console.log('locationRoutes:', require('./routes/locationRoutes'));
// console.log('skuRoutes:', require('./routes/skuRoutes'));
// console.log('transactionRoutes:', require('./routes/transactionRoutes'));

// // Now load them
// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/locations', require('./routes/locationRoutes'));
// app.use('/api/skus', require('./routes/skuRoutes'));
// app.use('/api/transactions', require('./routes/transactionRoutes'));

// // Error handler
// app.use(errorHandler);

// const PORT = process.env.PORT || 4000;
// app.listen(PORT, () => console.log(`IMOS server running on port ${PORT}`));

// server.js
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import connectDB from './config/db.js';
import errorHandler from './middleware/errorMiddleware.js';

import authRoutes from './routes/authRoutes.js';
import locationRoutes from './routes/locationRoutes.js';
import skuRoutes from './routes/skuRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';

const app = express();

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/skus', skuRoutes);
app.use('/api/transactions', transactionRoutes);

// Error handler
app.use(errorHandler);

// DB + Server
const PORT = process.env.PORT || 4000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`IMOS server running on port ${PORT}`);
  });
});
