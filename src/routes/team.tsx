import { createFileRoute } from "@tanstack/react-router";
import { CLINIC, TEAM } from "@/lib/clinic";
import { MessageCircle } from "lucide-react";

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
      <section className="bg-primary text-primary-foreground py-14">
        <div className="container-x text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Our Dentists in Al Ain</h1>
          <p className="mt-3 text-lg opacity-90">Specialist care from world-class professionals</p>
        </div>
      </section>

      <section className="container-x py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM.map((d) => (
            <div key={d.name} className="bg-card rounded-xl border border-border overflow-hidden flex flex-col">
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img src={d.photo} alt={`${d.name} — dentist in Al Ain`} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-primary">{d.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{d.specialty}</p>
                <p className="text-xs text-muted-foreground mt-2">License: {d.license}</p>
                <a href={CLINIC.whatsapp} target="_blank" rel="noopener" className="btn-gold mt-4 justify-center text-sm">
                  <MessageCircle size={16}/> Book with this Doctor
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
