import { Link } from "@tanstack/react-router";
import { CLINIC } from "@/lib/clinic";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const headStyle = { fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "#fff" };
const linkStyle = { fontFamily: "Inter, sans-serif", fontSize: 14, color: "rgba(255,255,255,0.65)" };

export function Footer() {
  return (
    <footer style={{ background: "#0B2545", color: "#fff", marginTop: 64 }}>
      <div style={{ height: 3, background: "linear-gradient(90deg, #0D9488, #B8934A)" }} />

      <div className="container-x py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src={CLINIC.logo} alt="ASMC logo" className="h-14 w-auto bg-white p-2 rounded" />
          <p className="mt-4 font-display italic" style={{ fontSize: 18, color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>
            {CLINIC.tagline}
          </p>
        </div>

        <div>
          <h4 style={headStyle} className="mb-4">Contact</h4>
          <ul className="space-y-3">
            <li className="flex gap-2" style={linkStyle}><MapPin size={16} className="shrink-0 mt-0.5"/>{CLINIC.address.line}</li>
            {CLINIC.phones.map((p) => (
              <li key={p} className="flex gap-2" style={linkStyle}><Phone size={16}/><a href={`tel:${p.replace(/\s/g,"")}`} className="hover:text-[#0D9488]">{p}</a></li>
            ))}
            <li className="flex gap-2" style={linkStyle}><Mail size={16}/><a href={`mailto:${CLINIC.email}`} className="hover:text-[#0D9488]">{CLINIC.email}</a></li>
          </ul>
        </div>

        <div>
          <h4 style={headStyle} className="mb-4">Opening Hours</h4>
          <ul className="space-y-3">
            {CLINIC.hours.map((h) => (
              <li key={h.d} className="flex gap-2" style={linkStyle}><Clock size={16} className="shrink-0 mt-0.5"/><span><strong style={{ color: "#fff" }}>{h.d}:</strong> {h.t}</span></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={headStyle} className="mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {[["/","Home"],["/about","About"],["/services","Services"],["/team","Team"],["/gallery","Gallery"],["/contact","Contact"]].map(([to,label]) => (
              <li key={to}><Link to={to} style={linkStyle} className="hover:text-[#0D9488]">{label}</Link></li>
            ))}
            <li><Link to="/appointment" style={{ ...linkStyle, color: "#B8934A", fontWeight: 600 }}>Book Appointment</Link></li>
          </ul>
        </div>
      </div>

      <div style={{ background: "#081B36" }}>
        <div className="container-x py-5 flex flex-col md:flex-row gap-3 justify-between" style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontFamily: "Inter, sans-serif" }}>
          <div>MOH License: {CLINIC.licenses.moh} • DOH Approval: {CLINIC.licenses.doh} • Approved by: {CLINIC.licenses.approved}</div>
          <div>© 2025 Al Ain Specialized Medical Center. All Rights Reserved.</div>
        </div>
      </div>
    </footer>
  );
}
