// const Transaction = require('../models/transactionModel');
// const SKU = require('../models/skuModel');
// const Location = require('../models/locationModel');

// // Helper: update inventory levels
// async function updateInventory(type, skuId, qty, sourceLoc, targetLoc) {
//     // Implement logic based on type of transaction, e.g. increment or decrement
// }

// // Log a transaction (audit log)
// exports.recordTransaction = async (req, res, next) => {
//     try {
//         const { type, sku, quantity, sourceLocation, targetLocation } = req.body;
//         // Validate locations, SKU, user
//         const transaction = await Transaction.create({
//             type,
//             sku,
//             quantity,
//             sourceLocation,
//             targetLocation,
//             user: req.user._id,
//         });
//         // Update SKUs and Locations: left as an exercise for brevity
//         res.status(201).json(transaction);
//     } catch (err) { next(err); }
// };

// exports.listTransactions = async (req, res, next) => {
//     try {
//         // Add filtering, search, export later
//         const txns = await Transaction.find().populate('sku user sourceLocation targetLocation');
//         res.json(txns);
//     } catch (err) { next(err); }
// };

import Transaction from '../models/transactionModel.js';
import SKU from '../models/skuModel.js';
import Location from '../models/locationModel.js';

// Helper: update inventory levels (to be implemented)
async function updateInventory(type, skuId, qty, sourceLoc, targetLoc) {
  // Implement logic based on type of transaction, e.g. increment or decrement
}

// Log a transaction (audit log)
const recordTransaction = async (req, res, next) => {
  try {
    const { type, sku, quantity, sourceLocation, targetLocation } = req.body;

    const transaction = await Transaction.create({
      type,
      sku,
      quantity,
      sourceLocation,
      targetLocation,
      user: req.user._id,
    });

    // Call inventory updater (logic left for implementation)
    await updateInventory(type, sku, quantity, sourceLocation, targetLocation);

    res.status(201).json(transaction);
  } catch (err) {
    next(err);
  }
};

const listTransactions = async (req, res, next) => {
  try {
    const txns = await Transaction.find()
      .populate('sku user sourceLocation targetLocation');
    res.json(txns);
  } catch (err) {
    next(err);
  }
};

export { recordTransaction, listTransactions };
