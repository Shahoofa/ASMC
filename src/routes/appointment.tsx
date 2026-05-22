import { createFileRoute } from "@tanstack/react-router";
import { CLINIC, SERVICES } from "@/lib/clinic";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";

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
    const subject = encodeURIComponent(`Appointment Request - ${f.name}`);
    const body = encodeURIComponent(`Name: ${f.name}\nPhone: ${f.phone}\nService: ${f.service}\nPreferred Date: ${f.date}\nNotes: ${f.message || "—"}`);
    window.location.href = `mailto:${CLINIC.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <PageHero
        eyebrow="Booking"
        title="Book Your Appointment"
        subtitle="We'll confirm within 24 hours"
        highlights={["Fast Response", "Flexible Time Slots", "Friendly Support"]}
      />

      <section className="container-x py-12 max-w-2xl">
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
          <p className="text-xs text-center text-muted-foreground">We'll receive your booking request by email and confirm within 24 hours.</p>
        </form>
      </section>
    </>
  );
}
