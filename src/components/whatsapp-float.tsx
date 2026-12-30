import { whatsappLink } from "@/lib/site";

/** Tombol WhatsApp melayang di semua halaman (pojok kanan bawah). */
export function WhatsAppFloat() {
  return (
    <aside aria-label="Kontak cepat">
      <a
        href={whatsappLink(
          "Halo HITS Digital Studio, saya ingin konsultasi proyek.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp dengan HITS Digital Studio (tab baru)"
        data-track-label="Floating WhatsApp"
        className="group fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-20 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-[#0A0E1A] shadow-[0_12px_30px_-8px_rgb(10_14_26/0.55)] transition-transform duration-150 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none print:hidden md:right-6 md:px-5 lg:bottom-6"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.84 9.84 0 0 0 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.76-1.09-4.5-3.91-4.64-4.09-.13-.18-1.1-1.47-1.1-2.8 0-1.33.7-1.98.95-2.25.24-.27.53-.34.71-.34h.51c.16 0 .38-.06.6.46.23.54.77 1.87.84 2 .07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.7 1.16 1.51 1.88 1.04.93 1.91 1.21 2.18 1.35.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.58.75 1.85.88.27.14.45.2.52.32.07.11.07.65-.17 1.33Z" />
        </svg>
        <span className="hidden text-sm font-semibold md:inline">
          Chat WhatsApp
        </span>
      </a>
    </aside>
  );
}
