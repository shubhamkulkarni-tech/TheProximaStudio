
import { google } from "googleapis";
import { googleOAuthClient } from "../config/googleOAuth";

const {
  GMAIL_USER,
  GMAIL_REFRESH_TOKEN,
} = process.env;

if (!GMAIL_USER || !GMAIL_REFRESH_TOKEN) {
  throw new Error(
    "Gmail API environment variables are missing."
  );
}

// Configure OAuth2 refresh token
googleOAuthClient.setCredentials({
  refresh_token: GMAIL_REFRESH_TOKEN,
});

// Gmail API client
const gmail = google.gmail({
  version: "v1",
  auth: googleOAuthClient,
});

interface ContactEmailData {
  name: string;
  email: string;
  company?: string;
  service: string;
  budget?: string;
  message: string;
}

export const sendContactEmail = async (
  data: ContactEmailData
) => {
  try {
    console.log("[EMAIL] Starting Gmail API delivery...");

    const subject = Buffer.from(
      `New Project Inquiry from ${data.name}`
    ).toString("base64");

    const message = [
      `From: The Proxima Studio Website <${GMAIL_USER}>`,
      `To: ${GMAIL_USER}`,
      `Reply-To: ${data.email}`,
      `Subject: =?UTF-8?B?${subject}?=`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: base64",
      "",
      Buffer.from(
        `
New inquiry received from The Proxima Studio website.

Name: ${data.name}
Email: ${data.email}
Company: ${data.company || "Not provided"}
Service: ${data.service}
Budget: ${data.budget || "Not specified"}

Project Details:
${data.message}
        `
      ).toString("base64"),
    ].join("\r\n");

    const rawMessage = Buffer.from(message)
      .toString("base64url");

    const result = await gmail.users.messages.send({
      userId: "me",
      requestBody: {
        raw: rawMessage,
      },
    });

    console.log("[EMAIL] Gmail API delivery successful.");

    return {
      messageId: result.data.id || "",
      accepted: [GMAIL_USER],
    };
  } catch (error) {
    console.error("[EMAIL] Gmail API delivery failed:", error);
    throw error;
  }
};

export const verifyEmailConnection = async () => {
  try {
    console.log("[EMAIL] Verifying Gmail API authorization...");

    const tokenInfo = await googleOAuthClient.getAccessToken();

    if (!tokenInfo.token) {
      throw new Error("Unable to obtain Google access token.");
    }

    console.log("[EMAIL] Gmail API authorization verified.");

    return true;
  } catch (error) {
    console.error("[EMAIL] Gmail API verification failed:", error);
    throw error;
  }
};
