import { z } from "zod";

/** Shared by the browser form and the API route, so rules never drift apart. */

export const TIME_SLOTS = [
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
] as const;

export const GENERAL_OPTIONS = [
  { value: "general-checkup", label: "General check-up / consultation" },
  { value: "toothache", label: "Toothache or dental problem" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const MAX_DAYS_AHEAD = 90;

/** Indian mobile: optional +91 / 91 / 0 prefix, then 10 digits starting 6–9. */
export function normaliseIndianMobile(input: string): string | null {
  const digits = input.replace(/[\s\-().]/g, "");
  const m = digits.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  return m ? `+91${m[1]}` : null;
}

/** Today's date in India (YYYY-MM-DD), independent of server timezone. */
export function todayInIndia(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
}

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function dateBounds(now = new Date()) {
  const min = todayInIndia(now);
  return { min, max: addDays(min, MAX_DAYS_AHEAD) };
}

export function buildAppointmentSchema(allowedTreatments: string[]) {
  // Bounds are computed at validation time, never when the schema is built.
  return z.object({
    patient_name: z
      .string()
      .trim()
      .min(2, "Please enter the patient’s name.")
      .max(80, "Please keep the name under 80 characters.")
      .regex(/^[\p{L}][\p{L}\s.'-]*$/u, "Please use letters only in the name."),
    phone: z
      .string()
      .trim()
      .refine((v) => normaliseIndianMobile(v) !== null, "Enter a 10-digit Indian mobile number, e.g. 98765 43210."),
    email: z
      .string()
      .trim()
      .max(120)
      .refine((v) => v === "" || z.email().safeParse(v).success, "Enter a valid email address, or leave it blank.")
      .optional()
      .default(""),
    treatment: z.string().refine((v) => allowedTreatments.includes(v), "Choose what the appointment is for."),
    preferred_date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a preferred date.")
      .refine((v) => v >= dateBounds().min, "Choose today or a later date.")
      .refine((v) => v <= dateBounds().max, `Choose a date within the next ${MAX_DAYS_AHEAD} days.`),
    preferred_time: z.enum(TIME_SLOTS.map((t) => t.value) as [string, ...string[]], { message: "Choose a preferred time of day." }),
    message: z.string().trim().max(500, "Please keep the message under 500 characters.").optional().default(""),
    consent: z.literal(true, { message: "Please agree to be contacted about your enquiry." }),
  });
}

export type AppointmentInput = z.infer<ReturnType<typeof buildAppointmentSchema>>;

/** Spam-protection fields sent alongside the form data. */
export const spamSchema = z.object({
  website: z.string().optional().default(""), // honeypot: must stay empty
  started_at: z.number().int().positive(),
});

export const MIN_FILL_MS = 3000;
