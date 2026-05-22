import { createFileRoute, Link } from "@tanstack/react-router";
import { CLINIC, TEAM } from "@/lib/clinic";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Dentists in Al Ain | ASMC Team" },
      { name: "description", content: "Meet our team of specialist dentists in Al Ain — orthodontists, endodontists, prosthodontists, and pediatric dentistry experts." },
      { property: "og:title", content: "Meet Our Dentists in Al Ain" },
      { property: "og:description", content: "Specialist dentists serving Al Ain residents at ASMC." },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Specialists"
        title="Our Dentists in Al Ain"
        subtitle="Specialist care from world-class professionals"
        highlights={["Internationally Trained", "Modern Protocols", "Patient-First Approach"]}
      />

      <section className="container-x py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {TEAM.map((d) => (
            <div key={d.name} className="card-lift overflow-hidden flex flex-col">
              <div className="aspect-[4/5] overflow-hidden bg-muted relative">
                <img src={d.photo} alt={`${d.name} — dentist in Al Ain`} loading="lazy" className="w-full h-full object-cover motion-image" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white via-white/60 to-transparent" />
              </div>
              <div className="p-6 flex-1 flex flex-col text-center">
                <h3 className="text-xl font-display font-bold text-primary">{d.name}</h3>
                <p className="text-sm text-[#00B5A3] mt-1 font-semibold">{d.specialty}</p>
                <Link to="/appointment" className="btn-teal mt-5 justify-center text-sm">
                  Book with this Doctor
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
