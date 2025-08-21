// const router = require('express').Router();
// const { protect, requireRole } = require('../middleware/authMiddleware');
// const controller = require('../controllers/locationController');

// router.get('/', protect, controller.listLocations);
// router.post('/', protect, requireRole('admin'), controller.createLocation);
// router.delete('/:id', protect, requireRole('admin'), controller.deleteLocation);
// // TODO: bulk import, update, hierarchical endpoints

// module.exports = router;

import { Router } from 'express';
import { protect, requireRole } from '../middleware/authMiddleware.js';
import * as controller from '../controllers/locationController.js';

const router = Router();

router.get('/', protect, controller.listLocations);
router.post('/', protect, requireRole('admin'), controller.createLocation);
router.delete('/:id', protect, requireRole('admin'), controller.deleteLocation);
// TODO: bulk import, update, hierarchical endpoints

export default router;
