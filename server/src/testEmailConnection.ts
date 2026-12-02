
import dotenv from "dotenv";
import path from "node:path";

async function testEmailDelivery() {
  try {
    dotenv.config({
      path: path.resolve(__dirname, "../.env"),
    });

    const { sendContactEmail } = await import(
      "./services/emailService.js"
    );

    const result = await sendContactEmail({
      name: "Proxima Test",
      email: process.env.GMAIL_USER!,
      company: "Test Company",
      service: "Website Development",
      budget: "₹25,000 – ₹50,000",
      message:
        "This is a test email to verify The Proxima Studio Gmail API integration.",
    });

    console.log("-----------------------------------");
    console.log(" Test email sent successfully");
    console.log(" Message ID:", result.messageId);
    console.log("-----------------------------------");
  } catch (error) {
    console.error("Test email delivery failed:", error);
    process.exitCode = 1;
  }
}

testEmailDelivery();
