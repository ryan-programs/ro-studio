"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { sendInquiryEmail } from "@/lib/email";
import { inquirySchema, SENT_COOKIE, type InquiryField, type InquiryState } from "@/lib/inquiry";
import { allow } from "@/lib/rate-limit";
import { site } from "@/content/site";

const fields: InquiryField[] = ["name", "email", "service", "date", "location", "message", "budget", "plate"];
const MIN_FILL_MS = 3000; // people take longer than this; most bots don't

export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const values = Object.fromEntries(fields.map((f) => [f, String(formData.get(f) ?? "")])) as Record<InquiryField, string>;

  // Spam checks. A filled hidden field or an instant submission is treated as
  // a bot: it is shown the normal confirmation, but nothing is sent.
  const honeypot = String(formData.get("company") ?? "");
  const startedAt = Number(formData.get("startedAt") ?? 0);
  const tooFast = !startedAt || Date.now() - startedAt < MIN_FILL_MS;
  if (honeypot || tooFast) return succeed();

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow(ip)) {
    return {
      status: "error",
      message: `Too many inquiries were sent from this connection. Please wait a few minutes, or email ${site.email}.`,
      values,
    };
  }

  const parsed = inquirySchema.safeParse(values);
  if (!parsed.success) {
    const errors: InquiryState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as InquiryField;
      errors[key] ??= issue.message;
    }
    return { status: "invalid", message: "Please check the highlighted fields.", errors, values };
  }

  const result = await sendInquiryEmail(parsed.data);
  if (!result.ok) {
    return {
      status: "error",
      message: `Your inquiry could not be sent just now. Please try again, or email ${site.email} directly.`,
      values,
    };
  }

  return succeed();
}

async function succeed(): Promise<never> {
  (await cookies()).set(SENT_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 600,
    path: "/thank-you",
  });
  redirect("/thank-you");
}
