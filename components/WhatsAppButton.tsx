"use client";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  // Replace with your own WhatsApp number (with country code, no + or spaces)
  const phone = "6281289194782";
  const message = encodeURIComponent(
    "Hello! I’d like to ask about your event services."
  );
  const whatsappLink = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-transform duration-300 hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}
