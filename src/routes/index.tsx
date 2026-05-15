import { createFileRoute, Link } from "@tanstack/react-router";
import { CLINIC, SERVICES, TEAM, TESTIMONIALS } from "@/lib/clinic";
import { Award, Users, Smile, DoorOpen, MapPin, MessageCircle, Phone, ArrowRight, ChevronDown, Check, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dentist in Al Ain | Al Ain Specialized Medical Center" },
      { name: "description", content: "Al Ain's trusted dental specialists with 25 years of excellence. Implants, orthodontics, veneers, whitening. Book today." },
      { property: "og:title", content: "Al Ain's Trusted Dental Specialists – 25 Years of Excellence" },
      { property: "og:description", content: "Advanced dental care in Al Ain. Walk-ins welcome. Book your appointment." },
      { property: "og:image", content: CLINIC.hero },
    ],
  }),
  component: HomePage,
});

const STATS = [
  { icon: Award, value: 25, suffix: "+", label: "Years Experience" },
  { icon: Users, value: 5, suffix: "", label: "Specialist Doctors" },
  { icon: Smile, value: 1000, suffix: "+", label: "Happy Patients" },
  { icon: DoorOpen, value: 100, suffix: "%", label: "Walk-ins Welcome" },
];

const TRUST = ["Walk-ins Welcome", "5 Specialist Doctors", "Same-Day Appointments"];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section
        className="relative flex items-center text-white overflow-hidden bg-hero"
        style={{ minHeight: "100svh" }}
      >
        <div className="container-x relative z-10 py-28 md:py-32 text-center mx-auto max-w-4xl">
          <span
            className="font-display italic"
            style={{ color: "#CCFBF1", fontSize: "clamp(1rem, 2vw, 1.25rem)", letterSpacing: "0.01em" }}
          >
            Al Ain's Premier Dental Clinic
          </span>
          <h1
            className="mt-4 text-white"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 700,
              fontSize: "clamp(3rem, 6vw, 5rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            Exceptional Dental Care,<br /><em style={{ color: "#CCFBF1", fontStyle: "italic" }}>Crafted for You</em>
          </h1>
          <p
            className="mt-6 mx-auto"
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 300,
              fontSize: 18,
              color: "rgba(255,255,255,0.85)",
              maxWidth: 620,
              lineHeight: 1.7,
            }}
          >
            Trusted by families in Al Ain for over 25 years. Book your appointment today.
          </p>
          <div className="mt-9 flex flex-wrap gap-3 justify-center">
            <Link to="/appointment" className="btn-teal">Book Appointment</Link>
            <Link to="/services" className="btn-outline-white">Our Services</Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 justify-center" style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", fontFamily: "Inter, sans-serif" }}>
            {TRUST.map((t) => (
              <span key={t} className="inline-flex items-center gap-2"><Check size={14} className="text-[#CCFBF1]" />{t}</span>
            ))}
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 scroll-indicator" style={{ color: "rgba(255,255,255,0.7)" }}>
          <ChevronDown size={28} />
        </div>
      </section>

      {/* STATS */}
      <section className="bg-soft" style={{ padding: "80px 0" }}>
        <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="card-lift text-center" style={{ padding: 28 }}>
                <div className="icon-tile mx-auto mb-4">
                  <s.icon size={24} />
                </div>
                <div className="font-display" style={{ fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--navy)" }}>
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 6 }}>{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WELCOME */}
      <section className="container-x" style={{ padding: "96px 20px" }}>
        <Reveal>
          <div className="section-head max-w-3xl mx-auto">
            <span className="eyebrow center">About ASMC</span>
            <h2 className="mt-4">Where Science Meets a Beautiful Smile</h2>
            <p className="sub">
              With 25 years of experience and the latest advances in dentistry, we deliver exceptional care to residents of Al Ain.
              When science, safety, and accuracy come together — the result is successful treatment and lasting smiles.
            </p>
          </div>
        </Reveal>
        <div className="text-center">
          <Link to="/about" className="btn-outline">Learn More <ArrowRight size={16} /></Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-surface" style={{ padding: "96px 0" }}>
        <div className="container-x">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow center">What We Offer</span>
              <h2 className="mt-4">Premium Dental Services in Al Ain</h2>
              <p className="sub">Complete dental care under one roof — from routine checkups to full smile makeovers.</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.slice(0, 6).map((s, i) => (
              <Reveal key={s.slug} delay={i * 80}>
                <Link to="/services" className="card-lift block h-full overflow-hidden group">
                  <div style={{ aspectRatio: "4 / 3", overflow: "hidden", background: "#f3f4f6" }}>
                    <img src={s.img} alt={`${s.title} in Al Ain`} loading="lazy" className="w-full h-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div style={{ padding: 28 }}>
                    <div className="icon-tile mb-4"><Smile size={22} /></div>
                    <h3 style={{ fontSize: 22, fontWeight: 600, color: "var(--navy)", lineHeight: 1.2 }}>{s.title}</h3>
                    <p style={{ marginTop: 10, fontSize: 15, color: "var(--text-mid)", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{s.desc}</p>
                    <span className="inline-flex items-center gap-1 mt-4" style={{ color: "#0D9488", fontSize: 14, fontWeight: 500 }}>
                      Learn More <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="btn-teal">View All Services <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-soft" style={{ padding: "96px 0" }}>
        <div className="container-x">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow center">Our Specialists</span>
              <h2 className="mt-4">Meet Our Dentists</h2>
              <p className="sub">Highly qualified specialists serving Al Ain with care and precision.</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM.slice(0, 3).map((d, i) => (
              <Reveal key={d.name} delay={i * 80}>
                <div className="card-lift overflow-hidden h-full">
                  <div style={{ aspectRatio: "4 / 3", overflow: "hidden", background: "#f3f4f6", borderRadius: "16px 16px 0 0" }}>
                    <img src={d.photo} alt={`${d.name} dentist Al Ain`} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <div style={{ padding: 24 }}>
                    <h3 style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)", lineHeight: 1.2 }}>{d.name}</h3>
                    <p className="mt-2" style={{ fontSize: 13, fontWeight: 500, color: "#0D9488", letterSpacing: "0.08em", textTransform: "uppercase" }}>{d.specialty}</p>
                    <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 6 }}>License: {d.license}</p>
                    <div style={{ height: 1, background: "var(--border-hex)", margin: "12px 0" }} />
                    <Link to="/appointment" className="inline-flex items-center gap-1" style={{ color: "#0D9488", fontSize: 14, fontWeight: 500 }}>
                      Book Appointment <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/team" className="btn-outline">View Full Team <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-surface" style={{ padding: "96px 0" }}>
        <div className="container-x">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow center">Patient Stories</span>
              <h2 className="mt-4">What Our Patients Say</h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <figure className="card-lift relative overflow-hidden h-full" style={{ padding: 32 }}>
                  <span
                    aria-hidden
                    className="absolute font-display select-none pointer-events-none"
                    style={{ top: -10, left: 12, fontSize: 96, lineHeight: 1, color: "#0D9488", opacity: 0.15 }}
                  >
                    "
                  </span>
                  <div className="flex gap-1 mb-3 relative">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} size={16} fill="#B8934A" stroke="#B8934A" />
                    ))}
                  </div>
                  <blockquote className="relative italic" style={{ fontSize: 16, color: "var(--text-mid)", lineHeight: 1.7 }}>
                    "{t.text}"
                  </blockquote>
                  <figcaption className="relative mt-5">
                    <div style={{ fontSize: 14, fontWeight: 600, color: "var(--navy)" }}>{t.name}</div>
                    <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Verified Patient</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MAP / CTA */}
      <section className="container-x" style={{ padding: "96px 20px" }}>
        <Reveal>
          <div className="section-head">
            <span className="eyebrow center">Visit Us</span>
            <h2 className="mt-4">Find Us in Al Ain</h2>
            <p className="sub">{CLINIC.address.line}</p>
          </div>
        </Reveal>
        <Reveal>
          <div className="card-lift overflow-hidden">
            <iframe src={CLINIC.mapsEmbed} width="100%" height="420" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="ASMC Al Ain location" style={{ border: 0, display: "block" }} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <a href={`tel:${CLINIC.telPrimary}`} className="btn-teal"><Phone size={18} /> Call Now</a>
            <a href={CLINIC.whatsapp} target="_blank" rel="noopener" className="btn-outline"><MessageCircle size={18} /> WhatsApp</a>
            <a href={`https://maps.google.com/?q=${encodeURIComponent(CLINIC.address.line)}`} target="_blank" rel="noopener" className="btn-outline"><MapPin size={18} /> Get Directions</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
