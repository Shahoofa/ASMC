import { Link } from "@tanstack/react-router";
import { CLINIC } from "@/lib/clinic";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="container-x py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <img src={CLINIC.logo} alt="ASMC logo" className="h-14 w-auto bg-white p-2 rounded" />
          <p className="mt-4 text-sm opacity-90">{CLINIC.tagline}</p>
        </div>

        <div>
          <h4 className="font-semibold text-gold mb-3 text-base">Contact</h4>
          <ul className="space-y-2 text-sm opacity-90">
            <li className="flex gap-2"><MapPin size={16} className="shrink-0 mt-0.5"/>{CLINIC.address.line}</li>
            {CLINIC.phones.map((p) => (
              <li key={p} className="flex gap-2"><Phone size={16}/><a href={`tel:${p.replace(/\s/g,"")}`}>{p}</a></li>
            ))}
            <li className="flex gap-2"><Mail size={16}/><a href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gold mb-3 text-base">Opening Hours</h4>
          <ul className="space-y-2 text-sm opacity-90">
            {CLINIC.hours.map((h) => (
              <li key={h.d} className="flex gap-2"><Clock size={16} className="shrink-0 mt-0.5"/><span><strong>{h.d}:</strong> {h.t}</span></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gold mb-3 text-base">Quick Links</h4>
          <ul className="space-y-1.5 text-sm opacity-90">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/team">Team</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/appointment" className="text-[#C9A84C] font-semibold">Book Appointment</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-5 text-xs opacity-80 flex flex-col md:flex-row gap-3 justify-between">
          <div>
            MOH License: {CLINIC.licenses.moh} • DOH Approval: {CLINIC.licenses.doh} • Approved by: {CLINIC.licenses.approved}
          </div>
          <div>© 2025 Al Ain Specialized Medical Center. All Rights Reserved.</div>
        </div>
      </div>
    </footer>
  );
}
