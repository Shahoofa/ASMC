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
      <section className="bg-primary text-primary-foreground py-14">
        <div className="container-x text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Dental Services in Al Ain</h1>
          <p className="mt-3 text-lg opacity-90">Complete dental care under one roof</p>
        </div>
      </section>

      <section className="container-x py-12 space-y-10">
        {SERVICES.map((s, i) => (
          <article key={s.slug} id={s.slug} className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted">
              <img src={s.img} alt={`${s.title} in Al Ain at ASMC`} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-primary">{s.title} in Al Ain</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{s.desc}</p>
              <a href={CLINIC.whatsapp} target="_blank" rel="noopener" className="btn-gold mt-5"><MessageCircle size={18}/> Book Appointment</a>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
