import { createFileRoute } from "@tanstack/react-router";
import { CLINIC } from "@/lib/clinic";
import { MessageCircle } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Al Ain Specialized Medical Center" },
      { name: "description", content: "Learn about Al Ain Specialized Medical Center — 25 years of trusted dental care in Al Ain by world-class specialists." },
      { property: "og:title", content: "About Al Ain Specialized Medical Center" },
      { property: "og:description", content: "25 years of trusted dental excellence serving Al Ain residents." },
      { property: "og:image", content: "https://asmc-bmq.ae/images/team/BASHAR-ALQASSAB.jpg" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container-x text-center">
          <h1 className="text-4xl md:text-5xl font-bold">About Al Ain Specialized Medical Center</h1>
          <p className="mt-3 text-lg opacity-90">{CLINIC.tagline}</p>
        </div>
      </section>

      <section className="container-x py-16 grid md:grid-cols-2 gap-10 items-center">
        <img src="https://asmc-bmq.ae/images/team/BASHAR-ALQASSAB.jpg" alt="Dr. Bashar Al Qassab, dentist in Al Ain" className="rounded-xl w-full object-cover aspect-[4/5] shadow-lg" />
        <div>
          <h2 className="text-3xl font-bold text-primary">25 Years of Dental Excellence</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Thank you for choosing Al Ain Specialized Medical Center. We have 25 years of experience and the latest advances in dentistry to offer the best health services to residents of Al Ain. When science, safety, and accuracy come together in one place, the result is successful treatment.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Our goal is to build long-term relationships with our patients and educate the community on how to keep their mouths and teeth healthy for life. We choose the best dentists in the field, educated at the world's finest universities, and equip them with the latest technologies and best dental materials available globally — all gathered in one place: your clinic, Al Ain Specialized Medical Center.
          </p>
          <a href={CLINIC.whatsapp} target="_blank" rel="noopener" className="btn-gold mt-6"><MessageCircle size={18}/> Book Appointment</a>
        </div>
      </section>
    </>
  );
}
