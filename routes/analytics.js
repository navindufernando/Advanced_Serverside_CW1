import express from 'express';
const router = express.Router();
import analyticsController from '../controllers/AnalyticsController.js';
import exportController from '../controllers/ExportController.js';
import { isAuthenticated } from '../middlewares/auth.js';

// All analytics routes require authentication
router.use(isAuthenticated);

// Dashboard
router.get('/dashboard', (req, res) => analyticsController.getDashboard(req, res));

// Detailed pages
router.get('/skills-gap', (req, res) => analyticsController.getSkillsGap(req, res));
router.get('/employment', (req, res) => analyticsController.getEmployment(req, res));
router.get('/alumni', (req, res) => analyticsController.getAlumniDirectory(req, res));

// Export page and download routes
router.get('/export', (req, res) => analyticsController.getExportPage(req, res));
router.get('/export/alumni-csv', (req, res) => exportController.exportAlumniCSV(req, res));
router.get('/export/skills-gap-csv', (req, res) => exportController.exportSkillsGapCSV(req, res));
router.get('/export/employment-csv', (req, res) => exportController.exportEmploymentCSV(req, res));
router.get('/export/full-report', (req, res) => exportController.exportFullReport(req, res));

export default router;