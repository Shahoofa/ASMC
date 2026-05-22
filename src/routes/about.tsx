import { createFileRoute, Link } from "@tanstack/react-router";
import { CLINIC } from "@/lib/clinic";
import { PageHero } from "@/components/PageHero";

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
      <PageHero
        eyebrow="About Us"
        title="About Al Ain Specialized Medical Center"
        subtitle={CLINIC.tagline}
        highlights={["25+ Years of Trust", "Advanced Dental Science", "Human-Centered Care"]}
      />

      <section className="container-x py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="card-lift overflow-hidden rounded-2xl">
          <img src="https://asmc-bmq.ae/images/team/BASHAR-ALQASSAB.jpg" alt="Dr. Bashar Al Qassab, dentist in Al Ain" className="w-full object-cover aspect-[4/5] motion-image" />
        </div>
        <div>
          <span className="text-[#00B5A3] font-semibold text-sm uppercase tracking-widest">Our Story</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-primary">25 Years of Dental Excellence</h2>
          <p className="mt-5 text-muted-foreground leading-relaxed text-lg">
            Thank you for choosing Al Ain Specialized Medical Center. We have 25 years of experience and the latest advances in dentistry to offer the best health services to residents of Al Ain. When science, safety, and accuracy come together in one place, the result is successful treatment.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Our goal is to build long-term relationships with our patients and educate the community on how to keep their mouths and teeth healthy for life. We choose the best dentists in the field, educated at the world's finest universities, and equip them with the latest technologies and best dental materials available globally — all gathered in one place: your clinic, ASMC.
          </p>
          <Link to="/appointment" className="btn-teal mt-7">Book Appointment</Link>
        </div>
      </section>
    </>
  );
}
