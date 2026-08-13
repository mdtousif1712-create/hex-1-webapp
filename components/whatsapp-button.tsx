'use client';

import { FaWhatsapp } from 'react-icons/fa';

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/1234567890" // Placeholder, user can update this
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 hover:shadow-xl md:bottom-8 md:right-8"
      aria-label="Contact us on WhatsApp"
    >
      <FaWhatsapp className="h-9 w-9" />
    </a>
  );
}
