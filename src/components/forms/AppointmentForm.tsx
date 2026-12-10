"use client";

import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck, LoaderCircle, MessageCircle, Phone } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { business, links } from "@/config/business";
import { buildAppointmentSchema, dateBounds, TIME_SLOTS } from "@/lib/validation/appointment";
import type { Option } from "@/lib/appointment-options";

type Values = {
  patient_name: string;
  phone: string;
  email: string;
  treatment: string;
  preferred_date: string;
  preferred_time: string;
  message: string;
  consent: boolean;
};

const empty: Values = {
  patient_name: "",
  phone: "",
  email: "",
  treatment: "",
  preferred_date: "",
  preferred_time: "",
  message: "",
  consent: false,
};

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; reference: string }
  | { kind: "whatsapp" }
  | { kind: "error"; message: string };

export function AppointmentForm({ options, enabled }: { options: Option[]; enabled: boolean }) {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const startedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const id = useIdSafe();

  const schema = useMemo(() => buildAppointmentSchema(options.map((o) => o.value)), [options]);

  // Client-only values (date limits use the visitor's "today"; ?treatment= preselects).
  const search = useSyncExternalStore(noopSubscribe, () => window.location.search, () => null);
  const bounds = search === null ? null : dateBounds();
  const preselected = useMemo(() => {
    const pre = search ? new URLSearchParams(search).get("treatment") : null;
    return pre && options.some((o) => o.value === pre) ? pre : "";
  }, [search, options]);
  const treatmentValue = values.treatment || preselected;

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status.kind !== "idle" && status.kind !== "submitting") {
      statusRef.current?.focus({ preventScroll: true });
      statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [status]);

  const set = <K extends keyof Values>(k: K, v: Values[K]) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  /** Validate one field on blur, for early feedback. */
  const current = { ...values, treatment: treatmentValue };

  const validateField = (k: keyof Values) => {
    const r = schema.safeParse(current);
    const issue = r.success ? undefined : r.error.issues.find((i) => i.path[0] === k);
    setErrors((e) => ({ ...e, [k]: issue?.message }));
  };

  const validateAll = () => {
    const r = schema.safeParse(current);
    if (r.success) {
      setErrors({});
      return r.data;
    }
    const next: Partial<Record<keyof Values, string>> = {};
    for (const i of r.error.issues) next[i.path[0] as keyof Values] ??= i.message;
    setErrors(next);
    const first = Object.keys(next)[0];
    formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    return null;
  };

  const whatsappText = () => {
    const t = options.find((o) => o.value === treatmentValue)?.label ?? treatmentValue;
    const time = TIME_SLOTS.find((s) => s.value === values.preferred_time)?.label ?? values.preferred_time;
    return [
      business.whatsappMessage,
      "",
      `Name: ${values.patient_name}`,
      `Mobile: ${values.phone}`,
      values.email && `Email: ${values.email}`,
      `For: ${t}`,
      `Preferred date: ${values.preferred_date} (${time})`,
      values.message && `Message: ${values.message}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status.kind === "submitting") return;
    const data = validateAll();
    if (!data) return;

    if (!enabled) {
      window.open(links.whatsappWith(whatsappText()), "_blank", "noopener,noreferrer");
      setStatus({ kind: "whatsapp" });
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/appointments/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: honeypot.current?.value ?? "", started_at: startedAt.current }),
      });
      const body = await res.json().catch(() => null);
      if (res.ok && body?.ok) {
        setStatus({ kind: "success", reference: body.reference });
        setValues(empty);
        return;
      }
      if (body?.fieldErrors) setErrors(body.fieldErrors);
      setStatus({ kind: "error", message: body?.message ?? "Something went wrong. Please call or WhatsApp the clinic." });
    } catch {
      setStatus({ kind: "error", message: "You seem to be offline. Check your connection, or call the clinic." });
    }
  }

  if (status.kind === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[var(--radius-panel)] bg-white p-8 outline-none sm:p-12">
        <span className="grid size-14 place-items-center rounded-full bg-yellow"><CircleCheck aria-hidden="true" className="size-7" /></span>
        <h2 className="t-h2 mt-6">Enquiry received</h2>
        <p className="t-lead mt-4 measure text-charcoal-soft">
          Thank you. The clinic will call you to confirm a time. Your appointment is confirmed only once they’ve spoken with you.
        </p>
        <p className="mt-4 t-small text-muted">Reference: {status.reference}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={links.tel} className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3.5 font-semibold text-ivory"><Phone aria-hidden="true" className="size-4" />Call {business.phone.display}</a>
          <button type="button" onClick={() => { setStatus({ kind: "idle" }); startedAt.current = Date.now(); }} className="rounded-full px-6 py-3.5 font-semibold shadow-[inset_0_0_0_2px_var(--color-charcoal)]">Send another enquiry</button>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-[var(--radius-panel)] bg-white p-6 sm:p-10" aria-describedby={`${id}-req`}>
      {!enabled && (
        <div role="note" className="mb-8 flex gap-3 rounded-[var(--radius-chip)] bg-pale-cyan p-4 t-small">
          <MessageCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <p>
            <strong>Online enquiries are not live yet.</strong> Fill in the form and we’ll open WhatsApp with your
            details ready to send to the clinic, or call <a className="prose-link" href={links.tel}>{business.phone.display}</a>.
          </p>
        </div>
      )}
      <p id={`${id}-req`} className="t-small text-muted">Fields marked * are required.</p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Field label="Patient name" name="patient_name" required error={errors.patient_name} className="sm:col-span-2">
          {(p) => <input {...p} type="text" autoComplete="name" maxLength={80} value={values.patient_name} onChange={(e) => set("patient_name", e.target.value)} onBlur={() => validateField("patient_name")} />}
        </Field>
        <Field label="Mobile number" name="phone" required error={errors.phone} hint="10-digit Indian mobile">
          {(p) => (
            <div className="relative">
              <span aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">+91</span>
              <input {...p} className={`${p.className} pl-14`} type="tel" inputMode="tel" autoComplete="tel-national" maxLength={16} value={values.phone} onChange={(e) => set("phone", e.target.value)} onBlur={() => validateField("phone")} />
            </div>
          )}
        </Field>
        <Field label="Email" name="email" error={errors.email} hint="Optional">
          {(p) => <input {...p} type="email" autoComplete="email" maxLength={120} value={values.email} onChange={(e) => set("email", e.target.value)} onBlur={() => validateField("email")} />}
        </Field>
        <Field label="What is the appointment for?" name="treatment" required error={errors.treatment} className="sm:col-span-2">
          {(p) => (
            <select {...p} value={treatmentValue} onChange={(e) => set("treatment", e.target.value)} onBlur={() => validateField("treatment")}>
              <option value="" disabled>Choose one</option>
              {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          )}
        </Field>
        <Field label="Preferred date" name="preferred_date" required error={errors.preferred_date}>
          {(p) => <input {...p} type="date" min={bounds?.min} max={bounds?.max} value={values.preferred_date} onChange={(e) => set("preferred_date", e.target.value)} onBlur={() => validateField("preferred_date")} />}
        </Field>
        <fieldset className="grid gap-2" aria-describedby={errors.preferred_time ? `preferred_time-err` : undefined}>
          <legend className="mb-2 text-[0.95rem] font-semibold">Preferred time <span aria-hidden="true">*</span></legend>
          <div className="grid grid-cols-3 gap-2">
            {TIME_SLOTS.map((s) => (
              <label key={s.value} className="relative">
                <input type="radio" name="preferred_time" value={s.value} checked={values.preferred_time === s.value} onChange={() => set("preferred_time", s.value)} className="peer sr-only" required />
                <span className="flex min-h-12 cursor-pointer items-center justify-center rounded-xl border-2 border-ivory-line bg-ivory/50 px-2 text-[0.92rem] font-medium transition-colors peer-checked:border-charcoal peer-checked:bg-yellow peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-charcoal">
                  {s.label}
                </span>
              </label>
            ))}
          </div>
          <ErrorText id="preferred_time-err" error={errors.preferred_time} />
        </fieldset>
        <Field label="Anything you’d like the clinic to know?" name="message" error={errors.message} hint="Optional. Please don’t include detailed medical history." className="sm:col-span-2">
          {(p) => <textarea {...p} rows={4} maxLength={500} value={values.message} onChange={(e) => set("message", e.target.value)} onBlur={() => validateField("message")} />}
        </Field>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Website<input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
      </div>

      <div className="mt-8">
        <label className="flex cursor-pointer gap-3">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-err" : undefined}
            className="mt-1 size-5 shrink-0 accent-charcoal"
          />
          <span className="t-small text-charcoal-soft">
            I agree that {business.name} may contact me by phone, WhatsApp or email about this enquiry, as described in the{" "}
            <a href="/privacy-policy/" className="prose-link" target="_blank">privacy policy</a>. *
          </span>
        </label>
        <ErrorText id="consent-err" error={errors.consent} />
      </div>

      <AnimatePresence>
        {(status.kind === "error" || status.kind === "whatsapp") && (
          <motion.div
            ref={statusRef}
            tabIndex={-1}
            role={status.kind === "error" ? "alert" : "status"}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden outline-none"
          >
            <div className={`mt-6 flex gap-3 rounded-[var(--radius-chip)] p-4 t-small ${status.kind === "error" ? "bg-[#FBE3DF] text-[#7A1E12]" : "bg-pale-cyan"}`}>
              {status.kind === "error" ? <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" /> : <MessageCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />}
              <p>
                {status.kind === "error"
                  ? status.message
                  : "WhatsApp has opened with your details. Press send there to deliver your enquiry. The clinic will reply to confirm a time."}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status.kind === "submitting"}
          className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-yellow px-8 py-4 font-semibold text-charcoal shadow-[inset_0_0_0_2px_var(--color-charcoal)] transition hover:bg-yellow-deep disabled:cursor-wait disabled:opacity-70"
        >
          {status.kind === "submitting" ? (
            <><LoaderCircle aria-hidden="true" className="size-4 animate-spin" />Sending enquiry…</>
          ) : enabled ? (
            "Send appointment enquiry"
          ) : (
            <><MessageCircle aria-hidden="true" className="size-4" />Send enquiry on WhatsApp</>
          )}
        </button>
        <p className="t-small text-muted">This is an enquiry. The clinic will contact you to confirm.</p>
      </div>
    </form>
  );
}

/* ---------- Field helpers ---------- */

const noopSubscribe = () => () => {};

function useIdSafe() {
  return useId().replace(/:/g, "");
}

type FieldProps = {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: (p: { id: string; name: string; className: string; required?: boolean; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
};

const inputBase =
  "w-full min-h-12 rounded-xl border-2 bg-ivory/40 px-4 py-3 text-[1rem] text-charcoal transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-muted focus:bg-white focus:outline-none focus:ring-4 focus:ring-cyan/40";

function Field({ label, name, required, error, hint, className = "", children }: FieldProps) {
  const describedBy = [hint && `${name}-hint`, error && `${name}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={`grid gap-2 ${className}`}>
      <label htmlFor={name} className="flex items-baseline justify-between gap-3 text-[0.95rem] font-semibold">
        <span>{label} {required && <span aria-hidden="true">*</span>}</span>
        {hint && <span id={`${name}-hint`} className="text-right text-[0.8rem] font-normal text-muted">{hint}</span>}
      </label>
      {children({
        id: name,
        name,
        required,
        "aria-invalid": !!error,
        "aria-describedby": describedBy,
        className: `${inputBase} ${error ? "border-[#B3261E] focus:border-[#B3261E]" : "border-ivory-line hover:border-muted/50 focus:border-charcoal"}`,
      })}
      <ErrorText id={`${name}-err`} error={error} />
    </div>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  return (
    <AnimatePresence initial={false}>
      {error && (
        <motion.p id={id} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5 text-[0.88rem] font-medium text-[#B3261E]">
          <CircleAlert aria-hidden="true" className="size-3.5 shrink-0" />
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
