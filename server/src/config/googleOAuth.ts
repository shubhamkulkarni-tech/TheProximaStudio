
import dotenv from "dotenv";
import path from "node:path";
import { google } from "googleapis";

// Load server/.env before reading environment variables
dotenv.config({
  path: path.resolve(__dirname, "../../.env"),
});

const {
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_REDIRECT_URI,
} = process.env;

if (
  !GOOGLE_CLIENT_ID ||
  !GOOGLE_CLIENT_SECRET ||
  !GOOGLE_REDIRECT_URI
) {
  throw new Error(
    "Google OAuth environment variables are missing. Check server/.env."
  );
}

export const googleOAuthClient = new google.auth.OAuth2(
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_REDIRECT_URI
);

export const GOOGLE_SCOPES = [
  "https://www.googleapis.com/auth/gmail.send",
];
