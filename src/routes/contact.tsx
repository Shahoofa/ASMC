import { createFileRoute } from "@tanstack/react-router";
import { CLINIC } from "@/lib/clinic";
import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Dentist in Al Ain — ASMC" },
      { name: "description", content: "Contact Al Ain Specialized Medical Center. Call 054-740-4009 or visit our clinic in Central District, Al Ain." },
      { property: "og:title", content: "Contact ASMC — Dentist in Al Ain" },
      { property: "og:description", content: "Call, WhatsApp, or visit our Al Ain dental clinic." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = `Hi, I'm ${form.name} (${form.phone}). ${form.message}`;
    window.open(`${CLINIC.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  }

  return (
    <>
      <section className="bg-primary text-primary-foreground py-14">
        <div className="container-x text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Contact ASMC</h1>
          <p className="mt-3 text-lg opacity-90">We're here to help — get in touch today</p>
        </div>
      </section>

      <section className="container-x py-12 grid lg:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-primary">Get in Touch</h2>
          <ul className="mt-5 space-y-4">
            <li className="flex gap-3"><MapPin className="text-gold shrink-0"/> <span>{CLINIC.address.line}</span></li>
            {CLINIC.phones.map((p) => (
              <li key={p} className="flex gap-3"><Phone className="text-gold shrink-0"/> <a href={`tel:${p.replace(/\s/g,"")}`} className="font-semibold">{p}</a></li>
            ))}
            <li className="flex gap-3"><Mail className="text-gold shrink-0"/> <a href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a></li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`tel:${CLINIC.telPrimary}`} className="btn-primary"><Phone size={18}/> Call Now</a>
            <a href={CLINIC.whatsapp} target="_blank" rel="noopener" className="btn-whatsapp"><MessageCircle size={18}/> WhatsApp Us</a>
          </div>

          <div className="mt-8 bg-secondary p-5 rounded-xl">
            <h3 className="font-bold text-primary text-lg">Opening Hours</h3>
            <table className="w-full mt-3 text-sm">
              <tbody>
                {CLINIC.hours.map((h) => (
                  <tr key={h.d} className="border-t border-border">
                    <td className="py-2 font-semibold">{h.d}</td>
                    <td className="py-2 text-muted-foreground text-right">{h.t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <form onSubmit={submit} className="bg-card border border-border rounded-xl p-6 shadow">
          <h2 className="text-2xl font-bold text-primary">Send a Message</h2>
          <p className="text-sm text-muted-foreground mt-1">We'll reply on WhatsApp shortly.</p>
          <div className="mt-5 space-y-4">
            <input required value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} placeholder="Your Name" className="w-full px-4 py-3 rounded-lg border border-border bg-background" />
            <input required value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} placeholder="Phone Number" type="tel" className="w-full px-4 py-3 rounded-lg border border-border bg-background" />
            <textarea required value={form.message} onChange={(e)=>setForm({...form,message:e.target.value})} placeholder="How can we help?" rows={5} className="w-full px-4 py-3 rounded-lg border border-border bg-background" />
            <button type="submit" className="btn-teal w-full justify-center"><MessageCircle size={18}/> Send via WhatsApp</button>
          </div>
        </form>
      </section>

      <section className="container-x pb-16">
        <div className="rounded-xl overflow-hidden border border-border shadow">
          <iframe src={CLINIC.mapsEmbed} width="100%" height="420" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="ASMC Al Ain location" style={{ border: 0 }} />
        </div>
      </section>
    </>
  );
}
