// const router = require('express').Router();
// const { protect } = require('../middleware/authMiddleware');
// const controller = require('../controllers/transactionController');

// router.get('/', protect, controller.listTransactions);
// router.post('/', protect, controller.recordTransaction);

// // TODO: bulk import, export, filters

// module.exports = router;

import { Router } from 'express';
import { protect } from '../middleware/authMiddleware.js';
import * as controller from '../controllers/transactionController.js';

const router = Router();

router.get('/', protect, controller.listTransactions);
router.post('/', protect, controller.recordTransaction);

// TODO: bulk import, export, filters

export default router;
