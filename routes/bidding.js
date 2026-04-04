import express from 'express';
const router = express.Router();
import biddingController from '../controllers/BiddingController.js';
import { isAuthenticated } from '../middlewares/auth.js';
import { bidValidation } from '../middlewares/validation.js';

// All bidding routes require authentication
router.use(isAuthenticated);

// Dashboard
router.get('/', (req, res) => biddingController.getDashboard(req, res));

// Place bid
router.post('/place', bidValidation, (req, res) => biddingController.placeBid(req, res));

// Update bid (increase only)
router.post('/update', bidValidation, (req, res) => biddingController.updateBid(req, res));

// Cancel bid
router.post('/cancel/:id', (req, res) => biddingController.cancelBid(req, res));

// Bid history
router.get('/history', (req, res) => biddingController.getHistory(req, res));

// Monthly limit status
router.get('/monthly-status', (req, res) => biddingController.getMonthlyStatus(req, res));

export default router;
