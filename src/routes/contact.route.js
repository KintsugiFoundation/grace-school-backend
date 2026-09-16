import express from "express";
import { createContactController } from "../controllers/contact.controller.js";
import verifyTurnstile from "../middlewares/verifyTurnstile.js";
import { submissionLimiter, emailLimiter } from "../middlewares/rateLimit.js";

const router = express.Router();

router.post(
  '/',
  submissionLimiter,
  emailLimiter,
  verifyTurnstile,
  createContactController
);

export default router;