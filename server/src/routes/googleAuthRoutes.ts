
import { Router } from "express";
import {
  getGoogleAuthUrl,
  handleGoogleCallback,
} from "../controllers/googleAuthController";

const router = Router();

// Generate Google authorization URL
router.get("/url", getGoogleAuthUrl);

// Handle Google OAuth callback
router.get("/callback", handleGoogleCallback);

export default router;
