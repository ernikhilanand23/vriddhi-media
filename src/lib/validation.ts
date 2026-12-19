import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  workEmail: z
    .string()
    .trim()
    .email("Please enter a valid work email address.")
    .max(160, "Email address must be 160 characters or fewer."),
  phoneNumber: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s\-()]{7,20}$/, "Please enter a valid phone number (7–20 digits)."),
  organisation: z
    .string()
    .trim()
    .min(2, "Please enter your company, clinic, or institution name.")
    .max(140, "Organisation name must be 140 characters or fewer."),
  industry: z.enum(
    [
      "Healthcare",
      "Education",
      "E-commerce",
      "Startup / SaaS",
      "Service Business",
      "Other",
    ],
    { required_error: "Please select your industry." }
  ),
  city: z
    .string()
    .trim()
    .min(2, "Please enter your city.")
    .max(80, "City name must be 80 characters or fewer."),
  serviceRequired: z.enum(
    [
      "LVS90 Healthcare Growth System",
      "AGN90 Education Growth System",
      "Performance Marketing (Google & Meta Ads)",
      "SEO & Local SEO",
      "Social Media Management",
      "Creative Design & Branding",
      "Website Design & Development",
      "Public Relations",
      "Lead Generation & Funnels",
      "Lead Nurturing & Automation",
      "Full Growth Strategy Consultation",
    ],
    { required_error: "Please select the primary service you need." }
  ),
  currentChallenge: z
    .string()
    .trim()
    .min(10, "Please briefly describe your current challenge (at least 10 characters).")
    .max(600, "Please keep this under 600 characters."),
  desiredOutcome: z
    .string()
    .trim()
    .min(6, "Please share the growth outcome you are aiming for.")
    .max(400, "Please keep this under 400 characters."),
  additionalMessage: z
    .string()
    .trim()
    .max(1000, "Additional message must be 1000 characters or fewer.")
    .optional()
    .default(""),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
