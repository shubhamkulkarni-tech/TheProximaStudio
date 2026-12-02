
import { Request, Response } from "express";
import { promises as fs } from "node:fs";
import path from "node:path";
import {
  googleOAuthClient,
  GOOGLE_SCOPES,
} from "../config/googleOAuth";

export const getGoogleAuthUrl = (_req: Request, res: Response) => {
  try {
    const authUrl = googleOAuthClient.generateAuthUrl({
      access_type: "offline",
      prompt: "consent",
      scope: GOOGLE_SCOPES,
    });

    res.status(200).json({
      success: true,
      authUrl,
    });
  } catch (error) {
    console.error("Google OAuth URL error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to generate Google authorization URL.",
    });
  }
};

export const handleGoogleCallback = async (
  req: Request,
  res: Response
) => {
  try {
    const code = req.query.code;

    if (typeof code !== "string") {
      res.status(400).send("Google authorization code is missing.");
      return;
    }

    const { tokens } = await googleOAuthClient.getToken(code);

    if (!tokens.refresh_token) {
      res.status(400).send(
        "Refresh token was not returned. Please revoke the previous app permission and authorize again."
      );
      return;
    }

    const envPath = path.resolve(process.cwd(), ".env");
    let envContent = await fs.readFile(envPath, "utf8");

    const refreshTokenLine = `GMAIL_REFRESH_TOKEN=${tokens.refresh_token}`;

    if (/^GMAIL_REFRESH_TOKEN=.*$/m.test(envContent)) {
      envContent = envContent.replace(
        /^GMAIL_REFRESH_TOKEN=.*$/m,
        refreshTokenLine
      );
    } else {
      envContent += `\n${refreshTokenLine}\n`;
    }

    await fs.writeFile(envPath, envContent, "utf8");

    res.status(200).send(
      "Google Gmail authorization successful. Refresh token saved securely in the server environment file. You can close this tab."
    );
  } catch (error) {
    console.error("Google OAuth callback error:", error);

    res.status(500).send(
      "Google authorization failed. Check the backend terminal for details."
    );
  }
};
