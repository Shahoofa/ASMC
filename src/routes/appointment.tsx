import { createFileRoute } from "@tanstack/react-router";
import { CLINIC, SERVICES } from "@/lib/clinic";
import { useState } from "react";
import { MessageCircle } from "lucide-react";

export const Route = createFileRoute("/appointment")({
  head: () => ({
    meta: [
      { title: "Book Appointment | Dentist in Al Ain — ASMC" },
      { name: "description", content: "Book your dental appointment at Al Ain Specialized Medical Center. Fast confirmation within 24 hours." },
      { property: "og:title", content: "Book a Dental Appointment in Al Ain" },
      { property: "og:description", content: "Quick booking with ASMC — Al Ain's trusted dental clinic." },
    ],
  }),
  component: AppointmentPage,
});

function AppointmentPage() {
  const [f, setF] = useState({ name: "", phone: "", service: SERVICES[0].title, date: "", message: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = `Hi ASMC, I'd like to book an appointment.\nName: ${f.name}\nPhone: ${f.phone}\nService: ${f.service}\nPreferred Date: ${f.date}\nNotes: ${f.message || "—"}`;
    window.open(`${CLINIC.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  }

  return (
    <>
      <section className="relative bg-hero text-white py-20 md:py-24 overflow-hidden">
        <div className="blob w-[420px] h-[420px] -top-20 -left-20" style={{ background: "radial-gradient(circle, #00B5A3 0%, transparent 70%)", opacity: 0.18 }} />
        <div className="blob w-[360px] h-[360px] top-1/3 -right-24" style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 70%)", opacity: 0.14 }} />
        <div className="container-x text-center relative">
          <span className="inline-block glass px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white">Booking</span>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold text-white text-hero">Book Your Appointment</h1>
          <p className="mt-4 text-lg opacity-90">We'll confirm within 24 hours</p>
        </div>
      </section>

      <section className="container-x py-12 max-w-2xl">
        <a href={CLINIC.whatsapp} target="_blank" rel="noopener" className="btn-whatsapp w-full justify-center mb-8 !py-4 text-lg">
          <MessageCircle size={22}/> Or WhatsApp Us Directly
        </a>

        <form onSubmit={submit} className="bg-card border border-border rounded-xl p-6 shadow space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5">Full Name *</label>
            <input required value={f.name} onChange={(e)=>setF({...f,name:e.target.value})} className="w-full px-4 py-3 rounded-lg border border-border bg-background"/>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">Phone Number *</label>
            <input required type="tel" value={f.phone} onChange={(e)=>setF({...f,phone:e.target.value})} className="w-full px-4 py-3 rounded-lg border border-border bg-background"/>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">Preferred Service</label>
            <select value={f.service} onChange={(e)=>setF({...f,service:e.target.value})} className="w-full px-4 py-3 rounded-lg border border-border bg-background">
              {SERVICES.map(s=> <option key={s.slug}>{s.title}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">Preferred Date</label>
            <input type="date" value={f.date} onChange={(e)=>setF({...f,date:e.target.value})} className="w-full px-4 py-3 rounded-lg border border-border bg-background"/>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">Message (optional)</label>
            <textarea value={f.message} onChange={(e)=>setF({...f,message:e.target.value})} rows={3} className="w-full px-4 py-3 rounded-lg border border-border bg-background"/>
          </div>
          <button type="submit" className="btn-teal w-full justify-center !py-4 text-lg">Submit Booking Request</button>
          <p className="text-xs text-center text-muted-foreground">We'll confirm your appointment within 24 hours.</p>
        </form>
      </section>
    </>
  );
}
