import { z } from "zod";
import { bookableOptions } from "@/content/services";

/** Set after a successful send; the thank-you page only shows while it exists. */
export const SENT_COOKIE = "ro_inquiry_sent";

/** Validation rules for the inquiry form, run on the server for every submission. */

const serviceIds = new Set([...bookableOptions.map((o) => o.id), "other"]);

export const budgetOptions = [
  "Under $150",
  "$150 to $300",
  "$300 to $500",
  "$500 or more",
  "Not sure yet",
] as const;

export const plateOptions = [
  { value: "remove", label: "Remove my plate" },
  { value: "keep", label: "Keep it as it is" },
  { value: "unsure", label: "Not sure yet" },
] as const;

/** Automotive packages ask whether the client wants their license plate removed. */
export const isAutomotive = (serviceId: string) => serviceId.startsWith("auto-");

export const inquirySchema = z
  .object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Please keep your name under 100 characters."),
  email: z
    .string()
    .trim()
    .max(200, "Please check your email address.")
    .pipe(z.email("Please enter a valid email address, like name@example.com.")),
  service: z.string().refine((v) => serviceIds.has(v), "Please choose the service you are interested in."),
  date: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Please choose a date from the calendar.")
    .refine((v) => v === "" || v >= todayInLA(), "Please choose a date that is today or later."),
  location: z.string().trim().max(200, "Please keep the location under 200 characters."),
  message: z
    .string()
    .trim()
    .min(20, "Please tell Ryan a little more about your project (at least 20 characters).")
    .max(4000, "Please keep the description under 4,000 characters."),
  budget: z.string().refine((v) => v === "" || (budgetOptions as readonly string[]).includes(v), "Please choose a budget from the list."),
  plate: z.string().refine((v) => v === "" || plateOptions.some((o) => o.value === v), "Please choose one of the options."),
  })
  .superRefine((d, ctx) => {
    if (isAutomotive(d.service) && !d.plate) {
      ctx.addIssue({ code: "custom", path: ["plate"], message: "Please let Ryan know whether to remove your license plate." });
    }
  });

export type Inquiry = z.infer<typeof inquirySchema>;
export type InquiryField = keyof Inquiry;

export type InquiryState = {
  status: "idle" | "invalid" | "error";
  message?: string;
  errors?: Partial<Record<InquiryField, string>>;
  values?: Partial<Record<InquiryField, string>>;
};

/** Today's date in the studio's time zone, as YYYY-MM-DD. */
export function todayInLA() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date());
}

export function plateLabel(value: string) {
  return plateOptions.find((o) => o.value === value)?.label ?? "";
}

export function serviceLabel(id: string) {
  return id === "other" ? "Something else" : (bookableOptions.find((o) => o.id === id)?.label ?? id);
}
