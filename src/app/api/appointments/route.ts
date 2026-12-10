import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { notifyClinic } from "@/lib/notify/email";
import { rateLimit } from "@/lib/rate-limit";
import { treatmentOptions } from "@/lib/appointment-options";
import { buildAppointmentSchema, MIN_FILL_MS, normaliseIndianMobile, spamSchema, TIME_SLOTS } from "@/lib/validation/appointment";

type ApiError = { ok: false; code: string; message: string; fieldErrors?: Record<string, string> };
const fail = (status: number, body: Omit<ApiError, "ok">) => NextResponse.json<ApiError>({ ok: false, ...body }, { status });

export async function POST(req: NextRequest) {
  // Same-origin only (browsers always send Origin on cross-site POSTs).
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) {
    return fail(403, { code: "forbidden", message: "Request not allowed." });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return fail(503, {
      code: "not_configured",
      message: "Online enquiries aren’t switched on yet. Please call or WhatsApp the clinic.",
    });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (!rateLimit(`appt:${ip}`)) {
    return fail(429, { code: "rate_limited", message: "Too many enquiries from this connection. Please try again later or call the clinic." });
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return fail(400, { code: "bad_request", message: "The form could not be read. Please try again." });
  }

  // Spam checks: honeypot filled or form submitted inhumanly fast → pretend success-free rejection.
  const spam = spamSchema.safeParse(raw);
  if (!spam.success || spam.data.website !== "" || Date.now() - spam.data.started_at < MIN_FILL_MS) {
    return fail(400, { code: "spam", message: "Your enquiry couldn’t be sent. Please call or WhatsApp the clinic." });
  }

  const options = treatmentOptions();
  const parsed = buildAppointmentSchema(options.map((o) => o.value)).safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return fail(422, { code: "invalid", message: "Please check the highlighted fields.", fieldErrors });
  }

  const d = parsed.data;
  const row = {
    patient_name: d.patient_name,
    phone: normaliseIndianMobile(d.phone)!,
    email: d.email || null,
    treatment: d.treatment,
    preferred_date: d.preferred_date,
    preferred_time: d.preferred_time,
    message: d.message || null,
    consent: true,
    status: "new",
  };

  const { data, error } = await supabase.from("appointments").insert(row).select("id").single();
  if (error || !data) {
    console.error("[appointments] insert failed", error?.message);
    return fail(500, { code: "server_error", message: "We couldn’t save your enquiry. Please call or WhatsApp the clinic." });
  }

  const email = await notifyClinic({
    ...row,
    id: data.id,
    treatmentLabel: options.find((o) => o.value === d.treatment)?.label ?? d.treatment,
    preferred_time: TIME_SLOTS.find((t) => t.value === d.preferred_time)?.label ?? d.preferred_time,
  });

  return NextResponse.json({ ok: true, reference: String(data.id).slice(0, 8).toUpperCase(), notified: email === "sent" });
}
