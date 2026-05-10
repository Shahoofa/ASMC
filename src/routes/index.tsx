import { createFileRoute, Link } from "@tanstack/react-router";
import { CLINIC, SERVICES, TEAM, TESTIMONIALS } from "@/lib/clinic";
import { Award, Sparkles, DoorOpen, MapPin, Star, MessageCircle, Phone } from "lucide-react";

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

const TRUST = [
  { icon: Award, label: "25 Years Experience" },
  { icon: Sparkles, label: "Advanced Technology" },
  { icon: DoorOpen, label: "Walk-ins Welcome" },
  { icon: MapPin, label: "Convenient Al Ain Location" },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[78vh] flex items-center text-white">
        <div className="absolute inset-0 -z-10">
          <img src={CLINIC.hero} alt="Modern dental clinic in Al Ain" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/75 to-primary/40" />
        </div>
        <div className="container-x py-20">
          <div className="max-w-2xl">
            <span className="inline-block bg-gold/20 backdrop-blur text-gold px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">25 Years in Al Ain</span>
            <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-tight">Al Ain's Trusted Dental Specialists – 25 Years of Excellence</h1>
            <p className="mt-5 text-lg md:text-xl opacity-95">Serving Al Ain with advanced dental care. Book your appointment today.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CLINIC.whatsapp} target="_blank" rel="noopener" className="btn-gold"><MessageCircle size={18}/> Book Appointment</a>
              <a href={`tel:${CLINIC.telPrimary}`} className="btn-whatsapp !bg-white/10 !backdrop-blur border border-white/30"><Phone size={18}/> Call Now</a>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-secondary border-y border-border">
        <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-6 py-8">
          {TRUST.map((t) => (
            <div key={t.label} className="flex items-center gap-3">
              <div className="bg-primary text-primary-foreground rounded-full p-3"><t.icon size={20}/></div>
              <span className="font-semibold text-sm md:text-base text-primary">{t.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="container-x py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Welcome to Al Ain Specialized Medical Center</h2>
          <p className="mt-4 text-muted-foreground text-lg">
            With 25 years of experience and the latest advances in dentistry, we deliver the best health services to residents of Al Ain. When science, safety, and accuracy come together, the result is successful treatment — and lasting smiles.
          </p>
          <Link to="/about" className="btn-primary mt-6">Learn More About Us</Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-secondary py-16">
        <div className="container-x">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Dental Services in Al Ain</h2>
            <p className="mt-3 text-muted-foreground">Complete dental care under one roof</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((s) => (
              <Link key={s.slug} to="/services" className="bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg hover:-translate-y-1 transition group">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img src={s.img} alt={`${s.title} in Al Ain`} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="p-4">
                  <h3 className="font-display font-bold text-primary text-lg">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">{s.desc}</p>
                  <span className="text-gold text-sm font-semibold mt-3 inline-block">Learn More →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="container-x py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Meet Our Dentists</h2>
          <p className="mt-3 text-muted-foreground">Highly qualified specialists serving Al Ain</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {TEAM.map((d) => (
            <div key={d.name} className="bg-card rounded-xl border border-border overflow-hidden text-center">
              <div className="aspect-square overflow-hidden bg-muted">
                <img src={d.photo} alt={d.name} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="p-3">
                <h3 className="font-bold text-primary text-sm">{d.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{d.specialty}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/team" className="btn-primary">View Full Team</Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container-x">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gold">What Our Patients Say</h2>
          <div className="grid md:grid-cols-2 gap-6 mt-10 max-w-4xl mx-auto">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="bg-white/5 rounded-xl p-6 border border-white/10">
                <div className="flex gap-1 text-gold">{[...Array(5)].map((_,i)=><Star key={i} size={18} fill="currentColor"/>)}</div>
                <blockquote className="mt-3 text-lg italic">"{t.text}"</blockquote>
                <figcaption className="mt-4 font-semibold text-gold">— {t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="container-x py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Find Us in Al Ain</h2>
          <p className="mt-2 text-muted-foreground">{CLINIC.address.line}</p>
        </div>
        <div className="rounded-xl overflow-hidden border border-border shadow">
          <iframe src={CLINIC.mapsEmbed} width="100%" height="420" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="ASMC Al Ain location" style={{ border: 0 }} />
        </div>
      </section>
    </>
  );
}
