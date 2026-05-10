import { createFileRoute, Link } from "@tanstack/react-router";
import { CLINIC, SERVICES, TEAM, TESTIMONIALS } from "@/lib/clinic";
import { Award, Users, Smile, DoorOpen, MapPin, MessageCircle, Phone, ArrowRight, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { WaveDivider } from "@/components/WaveDivider";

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

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center text-white overflow-hidden bg-hero">
        {/* Decorative blobs */}
        <div className="blob w-[480px] h-[480px] -top-32 -left-24" style={{ background: "radial-gradient(circle, #00B5A3 0%, transparent 70%)", opacity: 0.18 }} />
        <div className="blob w-[420px] h-[420px] top-1/3 -right-32" style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 70%)", opacity: 0.14 }} />
        <div className="blob w-[360px] h-[360px] bottom-0 left-1/3" style={{ background: "radial-gradient(circle, #00B5A3 0%, transparent 70%)", opacity: 0.1 }} />

        <div className="container-x py-24 md:py-32 relative z-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white">
              <ShieldCheck size={14} className="text-[#C9A84C]" /> 25 Years in Al Ain
            </span>
            <h1 className="mt-5 text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-white text-hero" style={{ fontFamily: "'Playfair Display', serif" }}>
              A Premium Smile,<br />
              <span className="text-[#C9A84C]">Crafted</span> in Al Ain.
            </h1>
            <p className="mt-6 text-lg md:text-xl opacity-90 max-w-xl leading-relaxed">
              Specialist dentists, advanced technology, and 25 years of trusted care — all under one roof in Central Al Ain.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={CLINIC.whatsapp} target="_blank" rel="noopener" className="btn-teal">
                <MessageCircle size={18} /> Book on WhatsApp
              </a>
              <a href={`tel:${CLINIC.telPrimary}`} className="btn-ghost">
                <Phone size={18} /> Call Now
              </a>
            </div>
          </div>

          {/* Glass info card */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="glass-card p-7 text-white">
              <h3 className="font-display text-2xl text-white">Visit Our Clinic</h3>
              <div className="mt-5 space-y-4 text-sm">
                <div className="flex gap-3"><MapPin size={18} className="text-[#C9A84C] shrink-0 mt-0.5" /><span className="opacity-90">{CLINIC.address.line}</span></div>
                {CLINIC.phones.map((p) => (
                  <div key={p} className="flex gap-3"><Phone size={18} className="text-[#C9A84C] shrink-0" /><a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-[#C9A84C]">{p}</a></div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-white/15 text-xs opacity-80">
                <strong className="text-white">Hours:</strong> Sat–Thu 9 AM–2 PM, 5–9 PM • Fri 3–9 PM
              </div>
            </div>
          </div>
        </div>

        <WaveDivider color="#F8FAFD" className="absolute bottom-0 left-0" />
      </section>

      {/* TRUST / STATS BAR */}
      <section className="bg-background py-16">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div className="card-lift p-6 md:p-7 text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4" style={{ background: "linear-gradient(135deg, rgba(0,181,163,0.12), rgba(0,181,163,0.04))" }}>
                  <s.icon size={28} className="text-[#00B5A3]" />
                </div>
                <div className="font-display text-4xl md:text-5xl font-bold text-primary">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1.5 text-sm text-muted-foreground font-medium">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WELCOME */}
      <section className="container-x py-16 md:py-24">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-[#00B5A3] font-semibold text-sm uppercase tracking-widest">About ASMC</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary">Where Science Meets a Beautiful Smile</h2>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
              With 25 years of experience and the latest advances in dentistry, we deliver exceptional care to residents of Al Ain.
              When science, safety, and accuracy come together — the result is successful treatment and lasting smiles.
            </p>
            <Link to="/about" className="btn-primary mt-8">Learn More <ArrowRight size={16} /></Link>
          </div>
        </Reveal>
      </section>

      {/* SERVICES */}
      <section className="relative bg-white pt-20 pb-24">
        <div className="container-x">
          <Reveal>
            <div className="text-center mb-12">
              <span className="text-[#00B5A3] font-semibold text-sm uppercase tracking-widest">What We Offer</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary">Premium Dental Services in Al Ain</h2>
              <p className="mt-4 text-muted-foreground">Complete dental care under one roof — from routine checkups to full smile makeovers.</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {SERVICES.slice(0, 6).map((s, i) => (
              <Reveal key={s.slug} delay={i * 80}>
                <Link to="/services" className="card-tilt block">
                  <div className="card-tilt-inner card-lift overflow-hidden h-full">
                    <div className="aspect-[4/3] overflow-hidden bg-muted relative">
                      <img src={s.img} alt={`${s.title} in Al Ain`} loading="lazy" className="w-full h-full object-cover transition duration-700 hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display font-bold text-primary text-lg md:text-xl">{s.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{s.desc}</p>
                      <span className="text-[#00B5A3] text-sm font-semibold mt-3 inline-flex items-center gap-1">
                        Learn More <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services" className="btn-teal">View All Services <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-background py-20">
        <div className="container-x">
          <Reveal>
            <div className="text-center mb-12">
              <span className="text-[#00B5A3] font-semibold text-sm uppercase tracking-widest">Our Specialists</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary">Meet Our Dentists</h2>
              <p className="mt-4 text-muted-foreground">Highly qualified specialists serving Al Ain</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {TEAM.map((d, i) => (
              <Reveal key={d.name} delay={i * 80}>
                <div className="card-lift overflow-hidden h-full">
                  <div className="aspect-[4/5] overflow-hidden bg-muted relative">
                    <img src={d.photo} alt={d.name} loading="lazy" className="w-full h-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white via-white/70 to-transparent" />
                  </div>
                  <div className="px-4 pb-4 -mt-2 relative text-center">
                    <h3 className="font-display font-bold text-primary text-base">{d.name}</h3>
                    <p className="text-xs text-[#00B5A3] mt-1 font-semibold">{d.specialty}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/team" className="btn-primary">View Full Team <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative bg-hero text-white py-24 overflow-hidden">
        <div className="blob w-[400px] h-[400px] -top-20 -left-20" style={{ background: "radial-gradient(circle, #00B5A3 0%, transparent 70%)", opacity: 0.15 }} />
        <div className="blob w-[400px] h-[400px] -bottom-20 -right-20" style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 70%)", opacity: 0.12 }} />
        <div className="container-x relative">
          <Reveal>
            <div className="text-center">
              <span className="text-[#C9A84C] font-semibold text-sm uppercase tracking-widest">Patient Stories</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-white">What Our Patients Say</h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6 mt-12 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 120}>
                <figure className="grad-border p-8 relative overflow-hidden text-foreground h-full">
                  <span
                    aria-hidden
                    className="absolute -top-6 -left-2 text-[#00B5A3] font-display select-none pointer-events-none"
                    style={{ fontSize: "180px", lineHeight: 1, opacity: 0.1 }}
                  >
                    "
                  </span>
                  <blockquote className="relative text-lg leading-relaxed text-foreground italic">
                    "{t.text}"
                  </blockquote>
                  <figcaption className="relative mt-5 font-semibold text-primary">— {t.name}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MAP / CTA */}
      <section className="container-x py-20">
        <Reveal>
          <div className="text-center mb-10">
            <span className="text-[#00B5A3] font-semibold text-sm uppercase tracking-widest">Visit Us</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary">Find Us in Al Ain</h2>
            <p className="mt-3 text-muted-foreground">{CLINIC.address.line}</p>
          </div>
        </Reveal>
        <Reveal>
          <div className="rounded-2xl overflow-hidden card-lift">
            <iframe src={CLINIC.mapsEmbed} width="100%" height="420" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="ASMC Al Ain location" style={{ border: 0, display: "block" }} />
          </div>
        </Reveal>
      </section>
    </>
  );
}
