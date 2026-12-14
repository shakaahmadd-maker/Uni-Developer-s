import { AGENCY_CONTACT } from '../data/careData';

export function FloatingWhatsApp() {
  return (
    <a
      href={AGENCY_CONTACT.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Home Care Services on WhatsApp"
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-2.5 h-11 sm:h-12 px-4 sm:px-5 rounded-full bg-[#1B2A4A] text-white border border-[#C5A059]/60 shadow-lg hover:bg-[#131E36] hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="w-5 h-5 text-[#F7E7CE] shrink-0"
      >
        <path
          d="M12 2.25C6.615 2.25 2.25 6.615 2.25 12c0 1.787.482 3.462 1.324 4.902L2.25 21.75l4.985-1.307A9.708 9.708 0 0 0 12 21.75c5.385 0 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.2 8.7c-.2-.45-.41-.46-.6-.47h-.51c-.18 0-.47.07-.71.33-.25.27-.94.92-.94 2.24 0 1.32.96 2.6 1.09 2.78.14.18 1.86 2.98 4.6 4.06 2.28.9 2.74.72 3.24.67.5-.05 1.59-.65 1.82-1.28.22-.63.22-1.17.16-1.28-.07-.11-.25-.18-.52-.31-.27-.14-1.59-.79-1.84-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.85 1.06-.16.18-.31.2-.58.07-.27-.14-1.13-.42-2.16-1.33-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.55.12-.12.27-.31.4-.47.14-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.14-.59-1.46-.83-1.99Z"
          fill="currentColor"
        />
      </svg>
      <span className="text-sm font-semibold whitespace-nowrap shrink-0">WhatsApp</span>
    </a>
  );
}
