const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');

// Login routes
router.post('/login/send-otp', authController.sendLoginOTP);
router.post('/login/verify-otp', authController.verifyLoginOTP);

// Signup routes
router.post('/signup/send-otp', authController.sendSignupOTP);
router.post('/signup/complete', authController.completeSignup);

// Protected routes
router.get('/profile', auth, authController.getProfile);

module.exports = router;