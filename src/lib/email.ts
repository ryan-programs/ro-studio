import { Resend } from "resend";
import { site } from "@/content/site";
import { isAutomotive, plateLabel, serviceLabel, type Inquiry } from "./inquiry";

/**
 * Sends an inquiry to the studio through Resend. Server-only: imported
 * by the contact form's Server Action, never by client code.
 *
 * Environment variables (set in .env.local and in Vercel):
 *   RESEND_API_KEY      required in production
 *   CONTACT_TO_EMAIL    where inquiries go (defaults to the studio email)
 *   CONTACT_FROM_EMAIL  sender (defaults to inquiries@simivalleyphotos.com, verified in Resend)
 */

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export type SendResult = { ok: true } | { ok: false; reason: "not-configured" | "failed" };

export async function sendInquiryEmail(inquiry: Inquiry): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  // Sent from the studio's own domain. Until Resend has verified it, sending
  // falls back to Resend's test sender, which delivers only to the email the
  // Resend account was created with (the studio email).
  const from = process.env.CONTACT_FROM_EMAIL || "RO STUDIO <inquiries@simivalleyphotos.com>";
  const fallbackFrom = "RO STUDIO <onboarding@resend.dev>";

  const rows: [string, string][] = [
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Service", serviceLabel(inquiry.service)],
    ["Preferred date", inquiry.date || "Not given"],
    ["Location", inquiry.location || "Not given"],
    ["Budget", inquiry.budget || "Not given"],
    ...(isAutomotive(inquiry.service) ? [["License plate", plateLabel(inquiry.plate)] as [string, string]] : []),
  ];

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject\n${inquiry.message}\n`;
  const html = `<div style="font-family:Georgia,serif;color:#202020;max-width:560px">
<h2 style="font-weight:400">New inquiry from ${escape(inquiry.name)}</h2>
<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
${rows.map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#635a50">${k}</td><td style="padding:6px 0">${escape(v)}</td></tr>`).join("\n")}
</table>
<h3 style="font-weight:400;margin-top:24px">Project</h3>
<p style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;white-space:pre-wrap">${escape(inquiry.message)}</p>
</div>`;

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      // Local development without a key: print the email instead of sending it.
      console.info(`[inquiry] RESEND_API_KEY is not set, so this email was not sent.\nTo: ${to}\n${text}`);
      return { ok: true };
    }
    console.error("[inquiry] RESEND_API_KEY is not set in production.");
    return { ok: false, reason: "not-configured" };
  }

  try {
    const resend = new Resend(apiKey);
    const message = {
      to,
      replyTo: inquiry.email,
      subject: `New inquiry: ${serviceLabel(inquiry.service)} from ${inquiry.name}`,
      text,
      html,
    };
    let { error } = await resend.emails.send({ from, ...message });
    if (error && /domain/i.test(error.message) && from !== fallbackFrom) {
      // The sending domain is not verified (yet): use the test sender instead.
      console.warn("[inquiry] Sending domain not verified yet; using Resend's test sender.");
      ({ error } = await resend.emails.send({ from: fallbackFrom, ...message }));
    }
    if (error) {
      console.error("[inquiry] Resend refused the email:", error.name, error.message);
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  } catch (e) {
    console.error("[inquiry] Could not reach Resend:", e instanceof Error ? e.message : e);
    return { ok: false, reason: "failed" };
  }
}
