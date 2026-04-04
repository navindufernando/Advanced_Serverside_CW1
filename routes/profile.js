import express from 'express';
const router = express.Router();
import profileController from '../controllers/ProfileController.js';
import { isAuthenticated } from '../middlewares/auth.js';
import upload from '../middlewares/upload.js';
import {
  profileValidation,
  degreeValidation,
  certificationValidation,
  licenceValidation,
  professionalCourseValidation,
  employmentValidation
} from '../middlewares/validation.js';

// All profile routes require authentication
router.use(isAuthenticated);

// Dashboard
router.get('/dashboard', (req, res) => profileController.getDashboard(req, res));

// Profile Edit
router.get('/edit', (req, res) => profileController.getEditProfile(req, res));
router.post('/edit', profileValidation, (req, res) => profileController.postEditProfile(req, res));

// Profile Image Upload
router.post('/upload-image', upload.single('profile_image'), (req, res) => profileController.postUploadImage(req, res));

// Profile Completion
router.get('/completion', (req, res) => profileController.getCompletionStatus(req, res));

// DEGREES
router.get('/degrees', (req, res) => profileController.getDegrees(req, res));
router.get('/degrees/add', (req, res) => profileController.getAddDegree(req, res));
router.post('/degrees', degreeValidation, (req, res) => profileController.postAddDegree(req, res));
router.get('/degrees/:id/edit', (req, res) => profileController.getEditDegree(req, res));
router.post('/degrees/:id', degreeValidation, (req, res) => profileController.postEditDegree(req, res));
router.post('/degrees/:id/delete', (req, res) => profileController.deleteDegree(req, res));

// CERTIFICATIONS 
router.get('/certifications', (req, res) => profileController.getCertifications(req, res));
router.get('/certifications/add', (req, res) => profileController.getAddCertification(req, res));
router.post('/certifications', certificationValidation, (req, res) => profileController.postAddCertification(req, res));
router.get('/certifications/:id/edit', (req, res) => profileController.getEditCertification(req, res));
router.post('/certifications/:id', certificationValidation, (req, res) => profileController.postEditCertification(req, res));
router.post('/certifications/:id/delete', (req, res) => profileController.deleteCertification(req, res));

// LICENCES 
router.get('/licences', (req, res) => profileController.getLicences(req, res));
router.get('/licences/add', (req, res) => profileController.getAddLicence(req, res));
router.post('/licences', licenceValidation, (req, res) => profileController.postAddLicence(req, res));
router.get('/licences/:id/edit', (req, res) => profileController.getEditLicence(req, res));
router.post('/licences/:id', licenceValidation, (req, res) => profileController.postEditLicence(req, res));
router.post('/licences/:id/delete', (req, res) => profileController.deleteLicence(req, res));

// PROFESSIONAL COURSES
router.get('/courses', (req, res) => profileController.getCourses(req, res));
router.get('/courses/add', (req, res) => profileController.getAddCourse(req, res));
router.post('/courses', professionalCourseValidation, (req, res) => profileController.postAddCourse(req, res));
router.get('/courses/:id/edit', (req, res) => profileController.getEditCourse(req, res));
router.post('/courses/:id', professionalCourseValidation, (req, res) => profileController.postEditCourse(req, res));
router.post('/courses/:id/delete', (req, res) => profileController.deleteCourse(req, res));

// EMPLOYMENT 
router.get('/employments', (req, res) => profileController.getEmployments(req, res));
router.get('/employments/add', (req, res) => profileController.getAddEmployment(req, res));
router.post('/employments', employmentValidation, (req, res) => profileController.postAddEmployment(req, res));
router.get('/employments/:id/edit', (req, res) => profileController.getEditEmployment(req, res));
router.post('/employments/:id', employmentValidation, (req, res) => profileController.postEditEmployment(req, res));
router.post('/employments/:id/delete', (req, res) => profileController.deleteEmployment(req, res));

export default router;
