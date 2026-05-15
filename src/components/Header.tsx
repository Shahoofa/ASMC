import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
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

interface Props { transparent?: boolean }

export function Header({ transparent = false }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = transparent && !scrolled;

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-40 transition-all duration-300"
        style={{
          height: 72,
          background: overHero ? "transparent" : "#ffffff",
          boxShadow: overHero ? "none" : "0 1px 0 #E5E7EB, 0 4px 24px rgba(0,0,0,0.06)",
        }}
      >
        <div className="container-x flex items-center justify-between h-full">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={CLINIC.logo}
              alt="ASMC dental clinic Al Ain logo"
              className={`h-10 md:h-11 w-auto transition ${overHero ? "brightness-0 invert" : ""}`}
            />
            <span
              className="hidden sm:block font-display leading-tight"
              style={{
                fontWeight: 600,
                fontSize: "14px",
                color: overHero ? "#fff" : "var(--navy)",
                letterSpacing: "0.01em",
              }}
            >
              Al Ain Specialized<br />Medical Center
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="nav-link"
                style={{ color: overHero ? "#fff" : "var(--navy)" }}
                activeProps={{ className: "nav-link active", style: { color: overHero ? "#CCFBF1" : "#0D9488" } }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <Link to="/appointment" className="btn-teal" style={{ padding: "11px 26px", fontSize: 13 }}>Book Appointment</Link>
          </nav>

          <button
            className="lg:hidden p-2"
            style={{ color: overHero ? "#fff" : "var(--navy)" }}
            onClick={() => setOpen(true)}
            aria-label="Menu"
          >
            <Menu />
          </button>
        </div>
      </header>

      {/* Mobile slide-in */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: "#E5E7EB" }}>
            <img src={CLINIC.logo} alt="ASMC" className="h-10" />
            <button onClick={() => setOpen(false)} aria-label="Close" className="p-2"><X /></button>
          </div>
          <nav className="p-6 flex flex-col gap-6">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="font-display"
                style={{ fontSize: 28, fontWeight: 600, color: "var(--navy)", letterSpacing: "-0.01em" }}
              >
                {n.label}
              </Link>
            ))}
            <Link to="/appointment" onClick={() => setOpen(false)} className="btn-teal justify-center mt-4">Book Appointment</Link>
            <div className="pt-6 mt-2 border-t space-y-3" style={{ borderColor: "#E5E7EB" }}>
              {CLINIC.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-2 text-sm" style={{ color: "var(--navy)" }}>
                  <Phone size={14} /> {p}
                </a>
              ))}
            </div>
          </nav>
        </aside>
      </div>
    </>
  );
}
