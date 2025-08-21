// const mongoose = require('mongoose');

// const transactionSchema = new mongoose.Schema({
//     type: {
//         type: String,
//         enum: ['receipt', 'put-away', 'internal-transfer', 'picking', 'dispatch'],
//         required: true
//     },
//     sku: { type: mongoose.Schema.Types.ObjectId, ref: 'SKU', required: true },
//     quantity: { type: Number, required: true },
//     sourceLocation: { type: mongoose.Schema.Types.ObjectId, ref: 'Location' }, // optional for receipts
//     targetLocation: { type: mongoose.Schema.Types.ObjectId, ref: 'Location' },
//     user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//     timestamp: { type: Date, default: Date.now },
//     details: String, // For audit log/comment
// }, { timestamps: true });

// module.exports = mongoose.model('Transaction', transactionSchema);

import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['receipt', 'put-away', 'internal-transfer', 'picking', 'dispatch'],
    required: true
  },
  sku: { type: mongoose.Schema.Types.ObjectId, ref: 'SKU', required: true },
  quantity: { type: Number, required: true },
  sourceLocation: { type: mongoose.Schema.Types.ObjectId, ref: 'Location' }, // optional for receipts
  targetLocation: { type: mongoose.Schema.Types.ObjectId, ref: 'Location' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  timestamp: { type: Date, default: Date.now },
  details: String // For audit log/comment
}, { timestamps: true });

const Transaction = mongoose.model('Transaction', transactionSchema);

export default Transaction;
