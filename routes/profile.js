import express from "express";
const router = express.Router();
import profileController from "../controllers/ProfileController.js";
import { isAuthenticated, hasRole } from "../middlewares/auth.js";
import upload from "../middlewares/upload.js";
import {
  profileValidation,
  degreeValidation,
  certificationValidation,
  licenceValidation,
  professionalCourseValidation,
  employmentValidation,
} from "../middlewares/validation.js";

// All profile routes require authentication
router.use(isAuthenticated);

// Dashboard is accessible to ALL authenticated users (alumni, developer)
router.get("/dashboard", (req, res) =>
  profileController.getDashboard(req, res)
);

// Profile management routes — Alumni only
router.get("/edit", hasRole("alumni"), (req, res) =>
  profileController.getEditProfile(req, res)
);
router.post("/edit", hasRole("alumni"), profileValidation, (req, res) =>
  profileController.postEditProfile(req, res)
);
router.post(
  "/upload-image",
  hasRole("alumni"),
  upload.single("profile_image"),
  (req, res) => profileController.postUploadImage(req, res)
);
router.get("/completion", hasRole("alumni"), (req, res) =>
  profileController.getCompletionStatus(req, res)
);

// DEGREES — Alumni only
router.get("/degrees", hasRole("alumni"), (req, res) =>
  profileController.getDegrees(req, res)
);
router.get("/degrees/add", hasRole("alumni"), (req, res) =>
  profileController.getAddDegree(req, res)
);
router.post("/degrees", hasRole("alumni"), degreeValidation, (req, res) =>
  profileController.postAddDegree(req, res)
);
router.get("/degrees/:id/edit", hasRole("alumni"), (req, res) =>
  profileController.getEditDegree(req, res)
);
router.post("/degrees/:id", hasRole("alumni"), degreeValidation, (req, res) =>
  profileController.postEditDegree(req, res)
);
router.post("/degrees/:id/delete", hasRole("alumni"), (req, res) =>
  profileController.deleteDegree(req, res)
);

// CERTIFICATIONS — Alumni only
router.get("/certifications", hasRole("alumni"), (req, res) =>
  profileController.getCertifications(req, res)
);
router.get("/certifications/add", hasRole("alumni"), (req, res) =>
  profileController.getAddCertification(req, res)
);
router.post(
  "/certifications",
  hasRole("alumni"),
  certificationValidation,
  (req, res) => profileController.postAddCertification(req, res)
);
router.get("/certifications/:id/edit", hasRole("alumni"), (req, res) =>
  profileController.getEditCertification(req, res)
);
router.post(
  "/certifications/:id",
  hasRole("alumni"),
  certificationValidation,
  (req, res) => profileController.postEditCertification(req, res)
);
router.post("/certifications/:id/delete", hasRole("alumni"), (req, res) =>
  profileController.deleteCertification(req, res)
);

// LICENCES — Alumni only
router.get("/licences", hasRole("alumni"), (req, res) =>
  profileController.getLicences(req, res)
);
router.get("/licences/add", hasRole("alumni"), (req, res) =>
  profileController.getAddLicence(req, res)
);
router.post("/licences", hasRole("alumni"), licenceValidation, (req, res) =>
  profileController.postAddLicence(req, res)
);
router.get("/licences/:id/edit", hasRole("alumni"), (req, res) =>
  profileController.getEditLicence(req, res)
);
router.post("/licences/:id", hasRole("alumni"), licenceValidation, (req, res) =>
  profileController.postEditLicence(req, res)
);
router.post("/licences/:id/delete", hasRole("alumni"), (req, res) =>
  profileController.deleteLicence(req, res)
);

// PROFESSIONAL COURSES — Alumni only
router.get("/courses", hasRole("alumni"), (req, res) =>
  profileController.getCourses(req, res)
);
router.get("/courses/add", hasRole("alumni"), (req, res) =>
  profileController.getAddCourse(req, res)
);
router.post(
  "/courses",
  hasRole("alumni"),
  professionalCourseValidation,
  (req, res) => profileController.postAddCourse(req, res)
);
router.get("/courses/:id/edit", hasRole("alumni"), (req, res) =>
  profileController.getEditCourse(req, res)
);
router.post(
  "/courses/:id",
  hasRole("alumni"),
  professionalCourseValidation,
  (req, res) => profileController.postEditCourse(req, res)
);
router.post("/courses/:id/delete", hasRole("alumni"), (req, res) =>
  profileController.deleteCourse(req, res)
);

// EMPLOYMENT — Alumni only
router.get("/employments", hasRole("alumni"), (req, res) =>
  profileController.getEmployments(req, res)
);
router.get("/employments/add", hasRole("alumni"), (req, res) =>
  profileController.getAddEmployment(req, res)
);
router.post(
  "/employments",
  hasRole("alumni"),
  employmentValidation,
  (req, res) => profileController.postAddEmployment(req, res)
);
router.get("/employments/:id/edit", hasRole("alumni"), (req, res) =>
  profileController.getEditEmployment(req, res)
);
router.post(
  "/employments/:id",
  hasRole("alumni"),
  employmentValidation,
  (req, res) => profileController.postEditEmployment(req, res)
);
router.post("/employments/:id/delete", hasRole("alumni"), (req, res) =>
  profileController.deleteEmployment(req, res)
);

export default router;
