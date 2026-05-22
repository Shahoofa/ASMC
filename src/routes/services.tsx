import { createFileRoute, Link } from "@tanstack/react-router";
import { CLINIC, SERVICES } from "@/lib/clinic";
import { PageHero } from "@/components/PageHero";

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
      <PageHero
        eyebrow="Our Services"
        title="Dental Services in Al Ain"
        subtitle="Complete dental care under one roof"
        highlights={["Cosmetic Dentistry", "Orthodontics", "Implants & Restorative Care"]}
      />

      <section className="container-x py-16 md:py-20 space-y-16">
        {SERVICES.map((s, i) => (
          <article key={s.slug} id={s.slug} className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden card-lift">
              <img
                src={s.img}
                alt={`${s.title} in Al Ain at ASMC`}
                loading="lazy"
                className="w-full h-full object-cover motion-image"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "https://asmc-bmq.ae/images/bg/bg18.jpg";
                }}
              />
            </div>
            <div>
              <span className="text-[#00B5A3] font-semibold text-sm uppercase tracking-widest">Service</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold text-primary">{s.title} in Al Ain</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed text-lg">{s.desc}</p>
              <Link to="/appointment" className="btn-teal mt-6">Book Appointment</Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
