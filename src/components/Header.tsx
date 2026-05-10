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
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          overHero
            ? "bg-transparent"
            : "bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.06)]"
        }`}
      >
        <div className="container-x flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={CLINIC.logo}
              alt="ASMC dental clinic Al Ain logo"
              className={`h-10 md:h-12 w-auto transition ${overHero ? "brightness-0 invert" : ""}`}
            />
            <span className={`hidden sm:block font-display font-bold leading-tight text-sm md:text-base ${overHero ? "text-white" : "text-primary"}`}>
              Al Ain Specialized<br />Medical Center
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`font-medium text-sm transition hover:opacity-80 ${overHero ? "text-white" : "text-foreground"}`}
                activeProps={{ style: { color: overHero ? "#C9A84C" : "#00B5A3" } }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <Link to="/appointment" className="btn-teal !py-2.5 !px-6 text-sm">Book Now</Link>
          </nav>

          <button
            className={`lg:hidden p-2 ${overHero ? "text-white" : "text-foreground"}`}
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
          className={`absolute right-0 top-0 h-full w-[82%] max-w-sm bg-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between p-5 border-b border-border">
            <img src={CLINIC.logo} alt="ASMC" className="h-10" />
            <button onClick={() => setOpen(false)} aria-label="Close" className="p-2"><X /></button>
          </div>
          <nav className="p-5 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-3 px-3 rounded-lg font-medium text-foreground hover:bg-secondary">
                {n.label}
              </Link>
            ))}
            <Link to="/appointment" onClick={() => setOpen(false)} className="btn-teal justify-center mt-4">Book Appointment</Link>
            <div className="mt-6 pt-5 border-t border-border space-y-3">
              {CLINIC.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-2 text-primary text-sm">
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
