import express from 'express';
const router = express.Router();
import apiAuthController from '../controllers/ApiAuthController.js';
import apiProfileController from '../controllers/ApiProfileController.js';
import apiBiddingController from '../controllers/ApiBiddingController.js';
import apiDeveloperController from '../controllers/ApiDeveloperController.js';
import apiPublicController from '../controllers/ApiPublicController.js';
import apiAnalyticsController from '../controllers/ApiAnalyticsController.js';
import { verifyJwt } from '../middlewares/auth.js';
import { authenticateApiKey, requirePermission } from '../middlewares/apiAuth.js';
import upload from '../middlewares/upload.js';
import * as v from '../middlewares/validation.js';
 
//  Health
router.get('/health', (req, res) => apiPublicController.healthCheck(req, res));

// Auth
router.post('/auth/register', v.registerValidation, (req, res) => apiAuthController.register(req, res));
router.post('/auth/login', v.loginValidation, (req, res) => apiAuthController.login(req, res));
router.get('/auth/verify-email/:token', (req, res) => apiAuthController.verifyEmail(req, res));
router.post('/auth/forgot-password', v.forgotPasswordValidation, (req, res) => apiAuthController.forgotPassword(req, res));
router.post('/auth/reset-password/:token', v.resetPasswordValidation, (req, res) => apiAuthController.resetPassword(req, res));
router.post('/auth/logout', verifyJwt, (req, res) => apiAuthController.logout(req, res));
router.post('/auth/resend-verification', (req, res) => apiAuthController.resendVerification(req, res));

// Profile
router.get('/profiles/me', verifyJwt, (req, res) => apiProfileController.getMyProfile(req, res));
router.put('/profiles/me', verifyJwt, v.profileValidation, (req, res) => apiProfileController.updateMyProfile(req, res));
router.post('/profiles/me/image', verifyJwt, upload.single('profile_image'), (req, res) => apiProfileController.uploadImage(req, res));
router.get('/profiles/me/completion', verifyJwt, (req, res) => apiProfileController.getCompletionStatus(req, res));

// Degrees CRUD
router.get('/profiles/me/degrees', verifyJwt, (req, res) => apiProfileController.getDegrees(req, res));
router.post('/profiles/me/degrees', verifyJwt, v.degreeValidation, (req, res) => apiProfileController.addDegree(req, res));
router.put('/profiles/me/degrees/:id', verifyJwt, v.degreeValidation, (req, res) => apiProfileController.updateDegree(req, res));
router.delete('/profiles/me/degrees/:id', verifyJwt, (req, res) => apiProfileController.deleteDegree(req, res));

// Certifications
router.get('/profiles/me/certifications', verifyJwt, (req, res) => apiProfileController.getCertifications(req, res));
router.post('/profiles/me/certifications', verifyJwt, v.certificationValidation, (req, res) => apiProfileController.addCertification(req, res));
router.put('/profiles/me/certifications/:id', verifyJwt, v.certificationValidation, (req, res) => apiProfileController.updateCertification(req, res));
router.delete('/profiles/me/certifications/:id', verifyJwt, (req, res) => apiProfileController.deleteCertification(req, res));

// Licences
router.get('/profiles/me/licences', verifyJwt, (req, res) => apiProfileController.getLicences(req, res));
router.post('/profiles/me/licences', verifyJwt, v.licenceValidation, (req, res) => apiProfileController.addLicence(req, res));
router.put('/profiles/me/licences/:id', verifyJwt, v.licenceValidation, (req, res) => apiProfileController.updateLicence(req, res));
router.delete('/profiles/me/licences/:id', verifyJwt, (req, res) => apiProfileController.deleteLicence(req, res));

// Professional Courses
router.get('/profiles/me/courses', verifyJwt, (req, res) => apiProfileController.getCourses(req, res));
router.post('/profiles/me/courses', verifyJwt, v.professionalCourseValidation, (req, res) => apiProfileController.addCourse(req, res));
router.put('/profiles/me/courses/:id', verifyJwt, v.professionalCourseValidation, (req, res) => apiProfileController.updateCourse(req, res));
router.delete('/profiles/me/courses/:id', verifyJwt, (req, res) => apiProfileController.deleteCourse(req, res));

// Employment
router.get('/profiles/me/employments', verifyJwt, (req, res) => apiProfileController.getEmployments(req, res));
router.post('/profiles/me/employments', verifyJwt, v.employmentValidation, (req, res) => apiProfileController.addEmployment(req, res));
router.put('/profiles/me/employments/:id', verifyJwt, v.employmentValidation, (req, res) => apiProfileController.updateEmployment(req, res));
router.delete('/profiles/me/employments/:id', verifyJwt, (req, res) => apiProfileController.deleteEmployment(req, res));

//  Bidding
router.get('/bids/tomorrow', verifyJwt, (req, res) => apiBiddingController.getTomorrowSlot(req, res));
router.get('/bids/status', verifyJwt, (req, res) => apiBiddingController.getBidStatus(req, res));
router.post('/bids', verifyJwt, v.bidValidation, (req, res) => apiBiddingController.placeBid(req, res));
router.put('/bids', verifyJwt, v.bidValidation, (req, res) => apiBiddingController.updateBid(req, res));
router.delete('/bids/:id', verifyJwt, (req, res) => apiBiddingController.cancelBid(req, res));
router.get('/bids/history', verifyJwt, (req, res) => apiBiddingController.getHistory(req, res));
router.get('/bids/monthly-status', verifyJwt, (req, res) => apiBiddingController.getMonthlyStatus(req, res));
router.post('/bids/university-event', verifyJwt, (req, res) => apiBiddingController.markUniversityEventAttendance(req, res));

//  Developer API Keys
router.get('/developer/keys', verifyJwt, (req, res) => apiDeveloperController.listKeys(req, res));
router.post('/developer/keys', verifyJwt, v.apiKeyValidation, (req, res) => apiDeveloperController.generateKey(req, res));
router.get('/developer/keys/:id/stats', verifyJwt, (req, res) => apiDeveloperController.getKeyStats(req, res));
router.post('/developer/keys/:id/revoke', verifyJwt, (req, res) => apiDeveloperController.revokeKey(req, res));

// Public API API Key protected

// Alumni of the Day — requires 'read:alumni_of_day' scope
router.get('/alumni-of-the-day',
  authenticateApiKey,
  requirePermission('read:alumni_of_day'),
  (req, res) => apiPublicController.getAlumniOfTheDay(req, res)
);

// Analytics API API Key protected

// Overview — requires 'read:analytics' scope
router.get('/analytics/overview',
  authenticateApiKey,
  requirePermission('read:analytics'),
  (req, res) => apiAnalyticsController.getOverview(req, res)
);

// Skills gap — requires 'read:analytics' scope
router.get('/analytics/skills-gap',
  authenticateApiKey,
  requirePermission('read:analytics'),
  (req, res) => apiAnalyticsController.getSkillsGap(req, res)
);

// Employment sectors — requires 'read:analytics' scope
router.get('/analytics/employment-sectors',
  authenticateApiKey,
  requirePermission('read:analytics'),
  (req, res) => apiAnalyticsController.getEmploymentSectors(req, res)
);

// Job titles — requires 'read:analytics' scope
router.get('/analytics/job-titles',
  authenticateApiKey,
  requirePermission('read:analytics'),
  (req, res) => apiAnalyticsController.getJobTitles(req, res)
);

// Top employers — requires 'read:analytics' scope
router.get('/analytics/top-employers',
  authenticateApiKey,
  requirePermission('read:analytics'),
  (req, res) => apiAnalyticsController.getTopEmployers(req, res)
);

// Degree distribution — requires 'read:analytics' scope
router.get('/analytics/degree-distribution',
  authenticateApiKey,
  requirePermission('read:analytics'),
  (req, res) => apiAnalyticsController.getDegreeDistribution(req, res)
);

// Certification trends — requires 'read:analytics' scope
router.get('/analytics/certifications',
  authenticateApiKey,
  requirePermission('read:analytics'),
  (req, res) => apiAnalyticsController.getCertificationTrends(req, res)
);

// Course trends — requires 'read:analytics' scope
router.get('/analytics/courses-trend',
  authenticateApiKey,
  requirePermission('read:analytics'),
  (req, res) => apiAnalyticsController.getCourseTrends(req, res)
);

// Alumni directory — requires 'read:alumni' scope (Analytics Dashboard)
router.get('/analytics/alumni',
  authenticateApiKey,
  requirePermission('read:alumni'),
  (req, res) => apiAnalyticsController.getAlumniDirectory(req, res)
);

export default router;