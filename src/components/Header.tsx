import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { CLINIC } from "@/lib/clinic";
import { Menu, X, Phone } from "lucide-react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/team", label: "Team" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      {/* Top utility bar */}
      <div className="hidden md:block bg-primary text-primary-foreground text-sm">
        <div className="container-x flex items-center justify-between py-2">
          <div className="flex items-center gap-4">
            {CLINIC.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-1.5 hover:text-gold transition">
                <Phone size={14} /> {p}
              </a>
            ))}
          </div>
          <a href={CLINIC.whatsapp} target="_blank" rel="noopener" className="font-semibold text-gold">Book on WhatsApp →</a>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="container-x flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-3">
            <img src={CLINIC.logo} alt="ASMC dental clinic Al Ain logo" className="h-10 md:h-12 w-auto" />
            <span className="hidden sm:block font-display font-bold text-primary leading-tight text-sm md:text-base">
              Al Ain Specialized<br/>Medical Center
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="text-foreground font-medium hover:text-primary transition" activeProps={{ className: "text-primary" }} activeOptions={{ exact: n.to === "/" }}>
                {n.label}
              </Link>
            ))}
            <Link to="/appointment" className="btn-gold !py-2.5 !px-5 text-sm">Book Appointment</Link>
          </nav>

          <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t border-border bg-background">
            <div className="container-x py-4 flex flex-col gap-3">
              {NAV.map((n) => (
                <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 font-medium text-foreground">
                  {n.label}
                </Link>
              ))}
              <Link to="/appointment" onClick={() => setOpen(false)} className="btn-gold justify-center mt-2">Book Appointment</Link>
              <div className="flex flex-col gap-2 pt-3 border-t border-border text-sm">
                {CLINIC.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-2 text-primary"><Phone size={14}/>{p}</a>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
