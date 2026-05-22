import { CLINIC } from "@/lib/clinic";
import { Phone } from "lucide-react";

export function MobileBookButton() {
  return (
    <div
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 flex"
      style={{
        height: 64,
        background: "#0B2545",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.15)",
      }}
    >
      <a
        href={`tel:${CLINIC.telPrimary}`}
        className="flex-1 flex items-center justify-center gap-2 text-white"
        style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 13, letterSpacing: "0.05em" }}
      >
        <Phone size={18} /> CALL NOW
      </a>
    </div>
  );
}
