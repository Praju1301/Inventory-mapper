// const SKU = require('../models/skuModel');

// const createSKU = async (req, res, next) => {
//     try {
//         const data = req.body;
//         const exists = await SKU.findOne({ skuCode: data.skuCode });
//         if (exists) return res.status(409).json({ error: 'SKU code exists' });
//         const sku = await SKU.create(data);
//         res.status(201).json(sku);
//     } catch (err) { next(err); }
// };

// const listSKUs = async (req, res, next) => {
//     try {
//         let query = {};
//         if (req.query.category) query.category = req.query.category;
//         if (req.query.skuCode) query.skuCode = req.query.skuCode;
//         const skus = await SKU.find(query).sort('skuCode');
//         res.json(skus);
//     } catch (err) { next(err); }
// };

// // ✅ EXPORT BOTH TOGETHER
// module.exports = {
//     createSKU,
//     listSKUs,
// };

import SKU from '../models/skuModel.js';

const createSKU = async (req, res, next) => {
  try {
    const data = req.body;
    const exists = await SKU.findOne({ skuCode: data.skuCode });
    if (exists) return res.status(409).json({ error: 'SKU code exists' });
    const sku = await SKU.create(data);
    res.status(201).json(sku);
  } catch (err) {
    next(err);
  }
};

const listSKUs = async (req, res, next) => {
  try {
    let query = {};
    if (req.query.category) query.category = req.query.category;
    if (req.query.skuCode) query.skuCode = req.query.skuCode;
    const skus = await SKU.find(query).sort('skuCode');
    res.json(skus);
  } catch (err) {
    next(err);
  }
};

export { createSKU, listSKUs };
