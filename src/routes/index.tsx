import { createFileRoute, Link } from "@tanstack/react-router";
import { CLINIC, SERVICES, TEAM, TESTIMONIALS } from "@/lib/clinic";
import { Award, Users, Smile, DoorOpen, MapPin, Phone, ArrowRight, ChevronDown, Check, Star } from "lucide-react";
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
  { icon: Users, value: 6, suffix: "", label: "Specialist Doctors" },
  { icon: Smile, value: 1000, suffix: "+", label: "Happy Patients" },
  { icon: DoorOpen, value: 100, suffix: "%", label: "Walk-ins Welcome" },
];

const TRUST = ["Walk-ins Welcome", "6 Specialist Doctors", "Same-Day Appointments"];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section
        className="page-hero page-hero--home"
      >
        <div className="page-hero__veil" aria-hidden />
        <div className="page-hero__orb page-hero__orb--teal" aria-hidden />
        <div className="page-hero__orb page-hero__orb--gold" aria-hidden />
        <div className="page-hero__ring page-hero__ring--left" aria-hidden />
        <div className="page-hero__ring page-hero__ring--right" aria-hidden />
        <div className="container-x relative z-10 py-28 md:py-32 text-center mx-auto max-w-4xl">
          <span className="hero-chip slide-in-left motion-pop">Al Ain's Premier Dental Clinic</span>
          <h1 className="hero-title mt-6 rotate-fade motion-sheen" style={{ animationDelay: "0.2s" }}>
            Exceptional Dental Care,<br /><em style={{ color: "#CCFBF1", fontStyle: "italic" }}>Crafted for You</em>
          </h1>
          <p className="hero-sub mt-6 slide-in-right" style={{ animationDelay: "0.4s" }}>
            Trusted by families in Al Ain for over 25 years. Experience modern dentistry with a personal touch.
          </p>
          <div className="mt-9 flex flex-wrap gap-3 justify-center" style={{ animationDelay: "0.6s" }}>
            <Link to="/appointment" className="btn-teal glow-pulse">Book Appointment</Link>
            <Link to="/services" className="btn-outline-white">Our Services</Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-2.5 justify-center">
            {TRUST.map((t, idx) => (
              <span key={t} className="hero-pill inline-flex items-center gap-2 scale-in" style={{ animationDelay: `${idx * 0.8}s` }}><Check size={14} className="text-[#CCFBF1]" />{t}</span>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <span className="hero-pill numeric-display" style={{ animationDelay: "0.4s" }}>25+ Years</span>
            <span className="hero-pill numeric-display" style={{ animationDelay: "1.1s" }}>1000+ Smiles</span>
            <span className="hero-pill numeric-display" style={{ animationDelay: "1.8s" }}>6 Specialists</span>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 scroll-indicator" style={{ color: "rgba(255,255,255,0.7)" }}>
          <ChevronDown size={28} />
        </div>
      </section>

      {/* STATS */}
      <section className="bg-soft" style={{ padding: "80px 0", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-500 via-transparent to-blue-500"></div>
        </div>
        <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="card-lift text-center hover:shadow-2xl transition-all duration-300 motion-fade-up" style={{ padding: 28 }}>
                <div className="icon-tile mx-auto mb-4 motion-float-slow" style={{ animationDelay: `${i * 0.2}s` }}>
                  <s.icon size={24} />
                </div>
                <div className="numeric-display" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--navy)", backgroundImage: "linear-gradient(135deg, #0B2545, #0D9488)", backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 6, fontWeight: 600 }}>{s.label}</div>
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
                <Link to="/services" className="card-lift block h-full overflow-hidden group hover:scale-105 transition-transform duration-300">
                  <div style={{ aspectRatio: "4 / 3", overflow: "hidden", background: "#f3f4f6" }}>
                    <img
                      src={s.img}
                      alt={`${s.title} in Al Ain`}
                      loading="lazy"
                      className="w-full h-full object-cover motion-image"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = "https://asmc-bmq.ae/images/bg/bg18.jpg";
                      }}
                    />
                  </div>
                  <div style={{ padding: 28 }}>
                    <div className="icon-tile mb-4 group-hover:scale-125 transition-transform duration-300"><Smile size={22} /></div>
                    <h3 style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)", lineHeight: 1.2 }}>{s.title}</h3>
                    <p style={{ marginTop: 10, fontSize: 15, color: "var(--text-mid)", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{s.desc}</p>
                    <span className="inline-flex items-center gap-1 mt-4 group-hover:translate-x-2 transition-transform duration-300" style={{ color: "#0D9488", fontSize: 14, fontWeight: 700 }}>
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
                <div className="card-lift overflow-hidden h-full hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <div style={{ aspectRatio: "4 / 3", overflow: "hidden", background: "#f3f4f6", borderRadius: "16px 16px 0 0" }}>
                    <img src={d.photo} alt={`${d.name} dentist Al Ain`} loading="lazy" className="w-full h-full object-cover motion-image" />
                  </div>
                  <div style={{ padding: 24 }}>
                    <h3 style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)", lineHeight: 1.2 }}>{d.name}</h3>
                    <p className="mt-2" style={{ fontSize: 13, fontWeight: 600, color: "#0D9488", letterSpacing: "0.08em", textTransform: "uppercase" }}>{d.specialty}</p>
                    <div style={{ height: 1, background: "var(--border-hex)", margin: "12px 0" }} />
                    <Link to="/appointment" className="inline-flex items-center gap-1 group hover:translate-x-2 transition-transform duration-300" style={{ color: "#0D9488", fontSize: 14, fontWeight: 600 }}>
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
                <figure className="card-lift relative overflow-hidden h-full hover:shadow-2xl transition-all duration-300 hover:scale-105" style={{ padding: 32 }}>
                  <span
                    aria-hidden
                    className="absolute font-display select-none pointer-events-none"
                    style={{ top: -10, left: 12, fontSize: 96, lineHeight: 1, color: "#0D9488", opacity: 0.15 }}
                  >
                    "
                  </span>
                  <div className="flex gap-1 mb-3 relative">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} size={16} fill="#B8934A" stroke="#B8934A" className="hover:scale-110 transition-transform" />
                    ))}
                  </div>
                  <blockquote className="relative italic" style={{ fontSize: 16, color: "var(--text-mid)", lineHeight: 1.7 }}>
                    "{t.text}"
                  </blockquote>
                  <figcaption className="relative mt-5">
                    <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)" }}>{t.name}</div>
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
          <div className="card-lift overflow-hidden hover:shadow-2xl transition-all duration-300">
            <iframe src={CLINIC.mapsEmbed} width="100%" height="420" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="ASMC Al Ain location" style={{ border: 0, display: "block" }} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <a href={`tel:${CLINIC.telPrimary}`} className="btn-teal hover:scale-110 transition-transform duration-300"><Phone size={18} /> Call Now</a>
            <a href={`https://maps.google.com/?q=${encodeURIComponent(CLINIC.address.line)}`} target="_blank" rel="noopener" className="btn-outline hover:scale-110 transition-transform duration-300"><MapPin size={18} /> Get Directions</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
