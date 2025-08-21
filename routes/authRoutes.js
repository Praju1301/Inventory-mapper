// // routes/authRoutes.js
// const router = require('express').Router();
// const Controller = require('../controllers/authController');

// router.post('/register', Controller.register);
// router.post('/login', Controller.login);

// module.exports = router; // <-- this line is essential
import express from 'express';
import { register, login } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

export default router;

