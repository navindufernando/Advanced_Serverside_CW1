import express from 'express';
const router = express.Router();
import authController from '../controllers/AuthController.js';
import { isNotAuthenticated } from '../middlewares/auth.js';
import {
  registerValidation,
  loginValidation,
  forgotPasswordValidation,
  resetPasswordValidation
} from '../middlewares/validation.js';

// Registration
router.get('/register', isNotAuthenticated, (req, res) => authController.getRegister(req, res));
router.post('/register', isNotAuthenticated, registerValidation, (req, res) => authController.postRegister(req, res));

// Email Verification
router.get('/verify-email/:token', (req, res) => authController.verifyEmail(req, res));
router.get('/resend-verification', isNotAuthenticated, (req, res) => authController.getResendVerification(req, res));
router.post('/resend-verification', isNotAuthenticated, (req, res) => authController.postResendVerification(req, res));

// Login / Logout
router.get('/login', isNotAuthenticated, (req, res) => authController.getLogin(req, res));
router.post('/login', isNotAuthenticated, loginValidation, (req, res) => authController.postLogin(req, res));
router.post('/logout', (req, res) => authController.logout(req, res));

// Password Reset
router.get('/forgot-password', isNotAuthenticated, (req, res) => authController.getForgotPassword(req, res));
router.post('/forgot-password', isNotAuthenticated, forgotPasswordValidation, (req, res) => authController.postForgotPassword(req, res));
router.get('/reset-password/:token', isNotAuthenticated, (req, res) => authController.getResetPassword(req, res));
router.post('/reset-password/:token', isNotAuthenticated, resetPasswordValidation, (req, res) => authController.postResetPassword(req, res));

export default router;
