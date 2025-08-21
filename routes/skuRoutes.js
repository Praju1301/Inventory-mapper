// const router = require('express').Router();
// // const { protect, requireRole } = require('../middleware/authMiddleware');
// const controller = require('../controllers/skuController');

// router.get('/', /* protect, */ controller.listSKUs);
// router.post('/', /* protect, requireRole('admin'), */ controller.createSKU);

// module.exports = router;

import { Router } from 'express';
// import { protect, requireRole } from '../middleware/authMiddleware.js';
import * as controller from '../controllers/skuController.js';

const router = Router();

router.get('/', /* protect, */ controller.listSKUs);
router.post('/', /* protect, requireRole('admin'), */ controller.createSKU);

export default router;
