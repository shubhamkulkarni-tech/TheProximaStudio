
import { Router } from "express";
import rateLimit from "express-rate-limit";
import { submitContactForm } from "../controllers/contactController";

const router = Router();

// Maximum 5 contact form submissions per IP in 15 minutes.
const contactFormLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many inquiries submitted. Please try again after 15 minutes.",
  },
});

router.post("/", contactFormLimiter, submitContactForm);

export default router;
