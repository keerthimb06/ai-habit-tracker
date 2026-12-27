import express from "express";
import { rateLimit } from "express-rate-limit";

import {
  weeklyReport,
  suggestHabits,
  recoveryPlan,
  chatAnalysis,
  morningMotivation,
} from "../controllers/aiController.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();

// Limit requests for each authenticated user
const userLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  keyGenerator: (req) => String(req.user._id),
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many AI requests. Please try again later.",
  },
});

// Limit total AI requests across the application
const globalLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  limit: 30,
  keyGenerator: () => "global-ai",
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Daily AI demo limit reached. Please try again later.",
  },
});

// Authentication and rate limiting
router.use(protect);
router.use(userLimiter);
router.use(globalLimiter);

// AI endpoints
router.post("/weekly-report", weeklyReport);
router.post("/suggest-habits", suggestHabits);
router.post("/recovery-plan", recoveryPlan);
router.post("/chat", chatAnalysis);
router.get("/morning", morningMotivation);

export default router;