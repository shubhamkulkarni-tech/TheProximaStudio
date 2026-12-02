
import { Request, Response } from "express";
import { z } from "zod";
import { sendContactEmail } from "../services/emailService";

// Reject unexpected control characters in user input.
const hasNoControlCharacters = (value: string) =>
  !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value);

// Single-line fields must not contain line breaks.
const isSingleLine = (value: string) =>
  !/[\r\n]/.test(value);

const singleLineField = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min)
    .max(max)
    .refine(hasNoControlCharacters, "Invalid characters.")
    .refine(isSingleLine, "Line breaks are not allowed.");

const contactSchema = z
  .object({
    name: singleLineField(2, 100),

    email: z
      .string()
      .trim()
      .email()
      .max(254)
      .transform((value) => value.toLowerCase()),

    company: z
      .string()
      .trim()
      .max(150)
      .refine(hasNoControlCharacters, "Invalid characters.")
      .refine(isSingleLine, "Line breaks are not allowed.")
      .optional()
      .default(""),

    service: singleLineField(2, 100),

    budget: z
      .string()
      .trim()
      .max(50)
      .refine(hasNoControlCharacters, "Invalid characters.")
      .refine(isSingleLine, "Line breaks are not allowed.")
      .optional()
      .default(""),

    message: z
      .string()
      .trim()
      .min(10)
      .max(3000)
      .refine(hasNoControlCharacters, "Invalid characters."),

    // Honeypot field: legitimate visitors should leave this empty.
    website: z.string().max(500).optional().default(""),
  })
  .strict();

export const submitContactForm = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validation = contactSchema.safeParse(req.body);

    // Validate incoming form data.
    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Please provide valid contact form details.",
        errors: validation.error.flatten().fieldErrors,
      });
      return;
    }

    // Honeypot detection: silently reject bot submissions.
    // Do not send an email for these submissions.
    if (validation.data.website.trim().length > 0) {
      res.status(200).json({
        success: true,
        message: "Your inquiry has been sent successfully.",
      });
      return;
    }

    // Send legitimate inquiries through Gmail API.
    const { website, ...contactData } = validation.data;

    const result = await sendContactEmail(contactData);

    if (!result.accepted?.length) {
      throw new Error("Email was not accepted by the mail server.");
    }

    res.status(200).json({
      success: true,
      message: "Your inquiry has been sent successfully.",
    });
  } catch (error) {
    console.error("[CONTACT] Submission error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to send your inquiry. Please try again later.",
    });
  }
};
