import { CLINIC } from "@/lib/clinic";
import { MessageCircle } from "lucide-react";

export function MobileBookButton() {
  return (
    <a
      href={CLINIC.whatsapp}
      target="_blank"
      rel="noopener"
      className="lg:hidden fixed bottom-4 inset-x-4 z-50 btn-gold justify-center shadow-2xl"
      style={{ paddingBlock: "1rem" }}
    >
      <MessageCircle size={20} /> Book Appointment on WhatsApp
    </a>
  );
}
