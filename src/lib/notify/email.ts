import "server-only";
import { business } from "@/config/business";

type Enquiry = {
  id: string;
  patient_name: string;
  phone: string;
  email: string | null;
  treatmentLabel: string;
  preferred_date: string;
  preferred_time: string;
  message: string | null;
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Sends the clinic a notification through Resend's HTTP API.
 * Skipped (returns "skipped") unless RESEND_API_KEY, EMAIL_FROM and
 * CLINIC_NOTIFICATION_EMAIL are all set — no address is hard-coded.
 */
export async function notifyClinic(e: Enquiry): Promise<"sent" | "skipped" | "failed"> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const to = process.env.CLINIC_NOTIFICATION_EMAIL;
  if (!apiKey || !from || !to) return "skipped";

  const rows: [string, string][] = [
    ["Patient", e.patient_name],
    ["Mobile", e.phone],
    ["Email", e.email || "—"],
    ["Treatment", e.treatmentLabel],
    ["Preferred date", e.preferred_date],
    ["Preferred time", e.preferred_time],
    ["Message", e.message || "—"],
    ["Reference", e.id],
  ];
  const html = `<h2 style="font-family:sans-serif">New appointment enquiry</h2>
<p style="font-family:sans-serif">Please call the patient to confirm a time. This enquiry is not yet a confirmed appointment.</p>
<table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#686D6D">${esc(k)}</td><td style="padding:6px 0"><strong>${esc(v)}</strong></td></tr>`)
    .join("")}</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        subject: `New appointment enquiry: ${e.patient_name} (${e.preferred_date})`,
        html,
        text,
        ...(e.email ? { reply_to: e.email } : {}),
        headers: { "X-Entity-Ref-ID": e.id },
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`[${business.shortName}] Resend error`, res.status, await res.text().catch(() => ""));
      return "failed";
    }
    return "sent";
  } catch (err) {
    console.error(`[${business.shortName}] Resend request failed`, err);
    return "failed";
  }
}
