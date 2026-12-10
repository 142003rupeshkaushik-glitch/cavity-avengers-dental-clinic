/** The enquiry journey is a real sequence, so it is numbered. */
const steps = [
  {
    title: "Send an enquiry",
    body: "Use the online form, WhatsApp, or simply call. Tell the clinic what you need and when suits you.",
  },
  {
    title: "The clinic confirms a time",
    body: "The team gets back to you to agree on an appointment. Your enquiry isn’t a booking until they confirm.",
  },
  {
    title: "Visit at Pipal Chowk",
    body: "Come to Shop No. 2, Block F, Mohan Garden, near Sanjeevani Public School.",
  },
];

export function EnquirySteps({ tone = "ivory" }: { tone?: "ivory" | "white" }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-[var(--radius-panel)] bg-ivory-line md:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.title} className={`${tone === "white" ? "bg-white" : "bg-ivory"} p-7 sm:p-9`}>
          <span aria-hidden="true" className="font-display text-[3.5rem] font-bold leading-none tracking-[-0.04em] text-cyan-deep">
            {i + 1}
          </span>
          <h3 className="t-h3 mt-6">{s.title}</h3>
          <p className="mt-3 text-charcoal-soft">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
