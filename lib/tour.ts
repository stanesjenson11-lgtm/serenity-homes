import * as z from "zod";
import { homeNames } from "./site";

export const careFor = ["A parent", "A spouse or partner", "Myself", "A client or patient", "Someone else"] as const;
export const careTypes = ["Not sure yet", "Residential care", "Memory care", "Respite care"] as const;
export const homeChoices = ["Not sure yet", ...homeNames] as const;

const text = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters.`);

/** A US number: 10 digits, or 11 starting with 1. Returned as 586-994-8418. */
export function usPhone(raw: string): string | null {
  const d = raw.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  return d.length === 10 ? `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}` : null;
}

export const tourSchema = z.object({
  name: text(80).min(2, "Please enter your name."),
  phone: text(30).refine((v) => usPhone(v) !== null, "Enter a 10-digit US phone number, like 586-994-8418."),
  email: z.union([z.literal(""), z.email("Enter an email address like name@example.com.").max(120)]).default(""),
  careFor: z.enum(careFor, "Choose who the care is for."),
  home: z.enum(homeChoices).default("Not sure yet"),
  careType: z.enum(careTypes).default("Not sure yet"),
  date: z.union([z.literal(""), z.iso.date("Choose a date from the calendar.")]).default(""),
  message: text(2000).default(""),
  // Honeypot: people never see it, so anything here came from a bot.
  website: z.string().max(200).default(""),
});

export type Tour = z.infer<typeof tourSchema>;
