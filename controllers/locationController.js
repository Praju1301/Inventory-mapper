// const Location = require('../models/locationModel');
// const SKU = require('../models/skuModel');

// exports.createLocation = async (req, res, next) => {
//     try {
//         const data = req.body;
//         // Build a unique code for hierarchy: e.g. A1-R2-S3-B4
//         const exists = await Location.findOne({ code: data.code });
//         if (exists) return res.status(409).json({ error: 'Location code already exists' });
//         const location = await Location.create(data);
//         res.status(201).json(location);
//     } catch (err) { next(err); }
// };

// exports.listLocations = async (req, res, next) => {
//     try {
//         // Optional: Support filters, pagination etc.
//         const locations = await Location.find();
//         res.json(locations);
//     } catch (err) { next(err); }
// };

// exports.deleteLocation = async (req, res, next) => {
//     try {
//         const location = await Location.findById(req.params.id);
//         if (!location) return res.sendStatus(404);
//         // Prevent deletion if assigned inventory
//         if (location.assignedSKUIds && location.assignedSKUIds.length > 0) {
//             return res.status(400).json({ error: 'Location has assigned SKUs' });
//         }
//         await location.deleteOne();
//         res.sendStatus(204);
//     } catch (err) { next(err); }
// };

// // TODO: Implement updateLocation, bulkImport (via CSV), hierarchical queries as per SRS


import Location from '../models/locationModel.js';
import SKU from '../models/skuModel.js';

const createLocation = async (req, res, next) => {
  try {
    const data = req.body;

    // Check if code already exists
    const exists = await Location.findOne({ code: data.code });
    if (exists) return res.status(409).json({ error: 'Location code already exists' });

    const location = await Location.create(data);
    res.status(201).json(location);
  } catch (err) {
    next(err);
  }
};

const listLocations = async (req, res, next) => {
  try {
    const locations = await Location.find();
    res.json(locations);
  } catch (err) {
    next(err);
  }
};

const deleteLocation = async (req, res, next) => {
  try {
    const location = await Location.findById(req.params.id);
    if (!location) return res.sendStatus(404);

    // Check if SKUs are assigned
    if (location.assignedSKUIds && location.assignedSKUIds.length > 0) {
      return res.status(400).json({ error: 'Location has assigned SKUs' });
    }

    await location.deleteOne();
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
};

// Exporting as named exports
export { createLocation, listLocations, deleteLocation };

// TODO: Implement updateLocation, bulkImport (via CSV), hierarchical queries as per SRS
