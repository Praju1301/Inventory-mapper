// const mongoose = require('mongoose');

// const locationSchema = new mongoose.Schema({
//     code: { type: String, required: true, unique: true }, // e.g. 'A1-R2-S3-B5'
//     name: { type: String, required: true }, // Optional: Human-readable name
//     level: { type: String, enum: ['aisle', 'rack', 'shelf', 'bin'], required: true },
//     parent: { type: mongoose.Schema.Types.ObjectId, ref: 'Location' }, // for hierarchy
//     capacity: {
//         volume: { type: Number },
//         weight: { type: Number }
//     },
//     status: { type: String, enum: ['active', 'inactive'], default: 'active' },
//     allowedCategories: [{ type: String }],
//     assignedSKUIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'SKU' }], // Prevent deleting if assigned
// }, { timestamps: true });

// module.exports = mongoose.model('Location', locationSchema);

import mongoose from 'mongoose';

const locationSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true }, // e.g. 'A1-R2-S3-B5'
  name: { type: String, required: true }, // Optional: Human-readable name
  level: { type: String, enum: ['aisle', 'rack', 'shelf', 'bin'], required: true },
  parent: { type: mongoose.Schema.Types.ObjectId, ref: 'Location' }, // for hierarchy
  capacity: {
    volume: { type: Number },
    weight: { type: Number }
  },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  allowedCategories: [{ type: String }],
  assignedSKUIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'SKU' }] // Prevent deleting if assigned
}, { timestamps: true });

const Location = mongoose.model('Location', locationSchema);

export default Location;
