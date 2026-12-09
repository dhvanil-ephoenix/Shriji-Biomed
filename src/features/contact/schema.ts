import { z } from "zod";

/** Shared by the form (client) and the server action. Messages are keys under Contact.form.errors. */
export const enquirySchema = z.object({
  name: z.string().trim().min(1, "required").max(120),
  email: z.string().trim().min(1, "required").pipe(z.email("email")),
  organization: z.string().trim().max(200).optional(),
  phone: z.string().trim().max(40).optional(),
  service: z.string().trim().max(120).optional(),
  message: z.string().trim().min(10, "message").max(5000),
});

export type EnquiryField = keyof z.infer<typeof enquirySchema>;
export type EnquiryErrorKey = "required" | "email" | "message";

export type EnquiryState = {
  /** error = invalid fields; failed = couldn't send; limited = too many submissions. */
  status: "idle" | "ok" | "error" | "failed" | "limited";
  errors?: Partial<Record<EnquiryField, EnquiryErrorKey>>;
  /** What was submitted, so fields refill after React resets the form on an unsuccessful attempt. */
  values?: Partial<Record<EnquiryField, string>>;
};
