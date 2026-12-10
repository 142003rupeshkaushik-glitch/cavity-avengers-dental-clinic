import { links } from "@/config/business";

function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3Z"
      />
    </svg>
  );
}

/** Floating WhatsApp enquiry — sits clear of content and the mobile menu button. */
export function WhatsAppButton() {
  return (
    <a
      href={links.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp us (opens WhatsApp)"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-charcoal p-3.5 text-ivory shadow-[0_12px_30px_-10px_rgba(37,43,45,0.6)] transition-transform duration-200 hover:-translate-y-0.5 sm:bottom-6 sm:right-6 sm:pr-5"
    >
      <span className="grid size-6 place-items-center text-[#25D366]"><WhatsAppGlyph /></span>
      <span className="hidden text-[0.95rem] font-semibold sm:inline">WhatsApp us</span>
    </a>
  );
}
