import { CLINIC } from "@/lib/clinic";
import { Phone, MessageCircle } from "lucide-react";

export function MobileBookButton() {
  return (
    <div
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 flex gap-2 px-3 py-3"
      style={{
        background: "linear-gradient(135deg, #00B5A3, #0A8F81)",
        borderRadius: "24px 24px 0 0",
        boxShadow: "0 -6px 24px rgba(0,181,163,0.35)",
      }}
    >
      <a
        href={`tel:${CLINIC.telPrimary}`}
        className="flex-1 flex items-center justify-center gap-2 bg-white/15 backdrop-blur text-white font-semibold py-3 rounded-full border border-white/25"
      >
        <Phone size={18} /> Call Now
      </a>
      <a
        href={CLINIC.whatsapp}
        target="_blank"
        rel="noopener"
        className="flex-1 flex items-center justify-center gap-2 bg-white text-[#0A8F81] font-bold py-3 rounded-full"
      >
        <MessageCircle size={18} /> WhatsApp
      </a>
    </div>
  );
}
