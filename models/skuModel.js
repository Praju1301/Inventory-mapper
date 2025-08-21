// const mongoose = require('mongoose');

// const skuSchema = new mongoose.Schema({
//     skuCode: { type: String, required: true, unique: true },
//     name: { type: String, required: true },
//     description: String,
//     category: String,
//     manufacturer: String,
//     unitOfMeasure: { type: String, required: true },
//     availableQty: { type: Number, default: 0 },
//     reservedQty: { type: Number, default: 0 },
//     minThreshold: { type: Number, default: 0 }, // For stock alerts
// }, { timestamps: true });

// module.exports = mongoose.model('SKU', skuSchema);

import mongoose from 'mongoose';

const skuSchema = new mongoose.Schema({
  skuCode: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: String,
  category: String,
  manufacturer: String,
  unitOfMeasure: { type: String, required: true },
  availableQty: { type: Number, default: 0 },
  reservedQty: { type: Number, default: 0 },
  minThreshold: { type: Number, default: 0 } // For stock alerts
}, { timestamps: true });

const SKU = mongoose.model('SKU', skuSchema);

export default SKU;
