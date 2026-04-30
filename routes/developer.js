import express from "express";
const router = express.Router();
import developerController from "../controllers/DeveloperController.js";
import { isAuthenticated, hasRole } from "../middlewares/auth.js";
import { apiKeyValidation } from "../middlewares/validation.js";

// All developer routes require authentication AND developer/admin role
router.use(isAuthenticated);
router.use(hasRole("developer", "admin"));

// Developer dashboard - list API keys
router.get("/", (req, res) => developerController.getDashboard(req, res));

// Generate new API key
router.post("/keys", apiKeyValidation, (req, res) =>
  developerController.generateKey(req, res)
);

// Revoke API key
router.post("/keys/:id/revoke", (req, res) =>
  developerController.revokeKey(req, res)
);

// View key statistics
router.get("/keys/:id/stats", (req, res) =>
  developerController.getKeyStatistics(req, res)
);

export default router;
