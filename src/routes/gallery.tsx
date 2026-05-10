import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Dental Cases in Al Ain — ASMC" },
      { name: "description", content: "Browse before/after results from our orthodontics, veneers, and dental implant cases in Al Ain." },
      { property: "og:title", content: "Dental Gallery — Al Ain" },
      { property: "og:description", content: "Real cases from ASMC: orthodontics, veneers, dental implants." },
    ],
  }),
  component: GalleryPage,
});

const CATS = {
  orthodontics: {
    label: "Orthodontics",
    images: [
      "https://asmc-bmq.ae/images/orthodontic/01.jpg",
      "https://asmc-bmq.ae/images/orthodontic/02.jpg",
      "https://asmc-bmq.ae/images/orthodontic/03.jpg",
      "https://asmc-bmq.ae/images/orthodontic/04.jpg",
      "https://asmc-bmq.ae/images/orthodontic/05.jpg",
      "https://asmc-bmq.ae/images/orthodontic/06.jpg",
    ],
  },
  veneers: {
    label: "Veneers",
    images: [
      "https://asmc-bmq.ae/images/veneers/01.jpg",
      "https://asmc-bmq.ae/images/veneers/02.jpg",
      "https://asmc-bmq.ae/images/veneers/03.jpg",
      "https://asmc-bmq.ae/images/veneers/04.jpg",
      "https://asmc-bmq.ae/images/veneers/05.jpg",
      "https://asmc-bmq.ae/images/veneers/06.jpg",
    ],
  },
  implants: {
    label: "Dental Implants",
    images: [
      "https://asmc-bmq.ae/images/implants/01.jpg",
      "https://asmc-bmq.ae/images/implants/02.jpg",
      "https://asmc-bmq.ae/images/implants/03.jpg",
      "https://asmc-bmq.ae/images/implants/04.jpg",
      "https://asmc-bmq.ae/images/implants/05.jpg",
      "https://asmc-bmq.ae/images/implants/06.jpg",
    ],
  },
} as const;

type Cat = keyof typeof CATS;

function GalleryPage() {
  const [active, setActive] = useState<Cat>("orthodontics");
  const cat = CATS[active];
  return (
    <>
      <section className="relative bg-hero text-white py-20 md:py-24 overflow-hidden">
        <div className="blob w-[420px] h-[420px] -top-20 -left-20" style={{ background: "radial-gradient(circle, #00B5A3 0%, transparent 70%)", opacity: 0.18 }} />
        <div className="blob w-[360px] h-[360px] top-1/3 -right-24" style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 70%)", opacity: 0.14 }} />
        <div className="container-x text-center relative">
          <span className="inline-block glass px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white">Real Results</span>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold text-white text-hero">Our Dental Gallery</h1>
          <p className="mt-4 text-lg opacity-90">Real results from patients in Al Ain</p>
        </div>
      </section>

      <section className="container-x py-12">
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {(Object.keys(CATS) as Cat[]).map((k) => (
            <button
              key={k}
              onClick={() => setActive(k)}
              className={`px-5 py-2.5 rounded-full font-semibold text-sm transition ${active === k ? "btn-teal !py-2.5" : "bg-white text-primary border border-border hover:border-[#00B5A3]"}`}
            >
              {CATS[k].label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {cat.images.map((src, i) => (
            <div key={src} className="aspect-square rounded-lg overflow-hidden bg-muted border border-border">
              <img src={src} alt={`${cat.label} case ${i+1} in Al Ain`} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition duration-500" onError={(e) => ((e.target as HTMLImageElement).style.opacity = "0.3")} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
