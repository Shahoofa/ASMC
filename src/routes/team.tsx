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
      <section className="relative bg-hero text-white py-20 md:py-24 overflow-hidden">
        <div className="blob w-[420px] h-[420px] -top-20 -left-20" style={{ background: "radial-gradient(circle, #00B5A3 0%, transparent 70%)", opacity: 0.18 }} />
        <div className="blob w-[360px] h-[360px] top-1/3 -right-24" style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 70%)", opacity: 0.14 }} />
        <div className="container-x text-center relative">
          <span className="inline-block glass px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white">Our Specialists</span>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold text-white text-hero">Our Dentists in Al Ain</h1>
          <p className="mt-4 text-lg opacity-90">Specialist care from world-class professionals</p>
        </div>
      </section>

      <section className="container-x py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {TEAM.map((d) => (
            <div key={d.name} className="card-lift overflow-hidden flex flex-col">
              <div className="aspect-[4/5] overflow-hidden bg-muted relative">
                <img src={d.photo} alt={`${d.name} — dentist in Al Ain`} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white via-white/60 to-transparent" />
              </div>
              <div className="p-6 flex-1 flex flex-col text-center">
                <h3 className="text-xl font-display font-bold text-primary">{d.name}</h3>
                <p className="text-sm text-[#00B5A3] mt-1 font-semibold">{d.specialty}</p>
                <p className="text-xs text-muted-foreground mt-2">License: {d.license}</p>
                <a href={CLINIC.whatsapp} target="_blank" rel="noopener" className="btn-teal mt-5 justify-center text-sm">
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
