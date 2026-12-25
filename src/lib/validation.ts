import { z } from "zod";
import { site } from "@/config/site";
import { todayIso } from "@/lib/dates";

const name = (label: string) =>
  z.string().trim().min(1, `Enter your ${label}.`).max(80, "Please shorten this to 80 characters.");

const email = z
  .string()
  .trim()
  .min(1, "Enter your email address.")
  .pipe(z.email("Enter an address like name@example.com."));

/** Accepts international formats: digits, spaces, brackets, dots, dashes and a leading plus. */
const phone = z
  .string()
  .trim()
  .min(1, "Enter a phone number.")
  .refine(
    (value) =>
      /^\+?[\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 7 && value.replace(/\D/g, "").length <= 15,
    "Enter a valid number, with country code.",
  );

export const guestSchema = z.object({
  firstName: name("first name"),
  lastName: name("last name"),
  email,
  phone,
  country: z.string().min(1, "Choose your country."),
  requests: z.string().trim().max(600, "Please keep requests under 600 characters."),
});

export const contactSchema = z.object({
  name: name("name"),
  email,
  subject: z.string().trim().min(1, "Enter a subject.").max(120, "Please shorten the subject."),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more, at least 10 characters.")
    .max(2000, "Please keep it under 2,000 characters."),
});

export const newsletterSchema = z.object({ email });

/** Shared by the restaurant, spa and experience inquiry forms. */
export const inquirySchema = z.object({
  name: name("name"),
  email,
  choice: z.string().min(1, "Choose an option."),
  date: z
    .string()
    .min(1, "Choose a date.")
    .refine((value) => value >= todayIso(site.location.timezone), "Choose a date from today onwards."),
  time: z.string(),
  guests: z
    .number({ error: "Enter the number of guests." })
    .int()
    .min(1, "At least one guest.")
    .max(20, "For more than 20, please write to us."),
  notes: z.string().trim().max(600, "Please keep notes under 600 characters."),
});

export type GuestValues = z.infer<typeof guestSchema>;
export type ContactValues = z.infer<typeof contactSchema>;
export type NewsletterValues = z.infer<typeof newsletterSchema>;
export type InquiryValues = z.infer<typeof inquirySchema>;
