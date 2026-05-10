import { createFileRoute } from "@tanstack/react-router";
import { CLINIC, SERVICES } from "@/lib/clinic";
import { MessageCircle } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Dental Services in Al Ain | ASMC" },
      { name: "description", content: "Implants, orthodontics, veneers, whitening, prosthodontics & more. Complete dental services in Al Ain by experienced specialists." },
      { property: "og:title", content: "Dental Services in Al Ain — ASMC" },
      { property: "og:description", content: "Complete dental care under one roof in Al Ain." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="relative bg-hero text-white py-20 md:py-24 overflow-hidden">
        <div className="blob w-[420px] h-[420px] -top-20 -left-20" style={{ background: "radial-gradient(circle, #00B5A3 0%, transparent 70%)", opacity: 0.18 }} />
        <div className="blob w-[360px] h-[360px] top-1/3 -right-24" style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 70%)", opacity: 0.14 }} />
        <div className="container-x text-center relative">
          <span className="inline-block glass px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white">Our Services</span>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold text-white text-hero">Dental Services in Al Ain</h1>
          <p className="mt-4 text-lg opacity-90">Complete dental care under one roof</p>
        </div>
      </section>

      <section className="container-x py-16 md:py-20 space-y-16">
        {SERVICES.map((s, i) => (
          <article key={s.slug} id={s.slug} className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden card-lift">
              <img src={s.img} alt={`${s.title} in Al Ain at ASMC`} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-[#00B5A3] font-semibold text-sm uppercase tracking-widest">Service</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold text-primary">{s.title} in Al Ain</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed text-lg">{s.desc}</p>
              <a href={CLINIC.whatsapp} target="_blank" rel="noopener" className="btn-teal mt-6"><MessageCircle size={18}/> Book Appointment</a>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
