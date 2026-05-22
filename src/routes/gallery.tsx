import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";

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
      "https://asmc-bmq.ae/images/gallery/ortho/1ortho.jpg",
      "https://asmc-bmq.ae/images/gallery/ortho/2ortho.jpg",
      "https://asmc-bmq.ae/images/gallery/ortho/3ortho.jpg",
      "https://asmc-bmq.ae/images/gallery/ortho/4ortho.jpg",
      "https://asmc-bmq.ae/images/gallery/ortho/5ortho.jpg",
      "https://asmc-bmq.ae/images/gallery/ortho/6ortho.jpg",
      "https://asmc-bmq.ae/images/gallery/ortho/7ortho.jpg",
      "https://asmc-bmq.ae/images/gallery/ortho/8ortho.jpg",
      "https://asmc-bmq.ae/images/gallery/ortho/9ortho.jpg",
      "https://asmc-bmq.ae/images/gallery/ortho/10ortho.jpg",
      "https://asmc-bmq.ae/images/gallery/ortho/11ortho.jpg",
      "https://asmc-bmq.ae/images/gallery/ortho/12ortho.jpg",
      "https://asmc-bmq.ae/images/gallery/ortho/13ortho.jpg",
    ],
  },
  veneers: {
    label: "Veneers",
    images: [
      "https://asmc-bmq.ae/images/gallery/veneer/1veneer.jpg",
      "https://asmc-bmq.ae/images/gallery/veneer/2veneer.jpg",
      "https://asmc-bmq.ae/images/gallery/veneer/3veneer.jpg",
      "https://asmc-bmq.ae/images/gallery/veneer/4veneer.jpg",
      "https://asmc-bmq.ae/images/gallery/veneer/5veneer.jpg",
      "https://asmc-bmq.ae/images/gallery/veneer/6veneer.jpg",
      "https://asmc-bmq.ae/images/gallery/veneer/7veneer.jpg",
      "https://asmc-bmq.ae/images/gallery/veneer/8veneer.jpg",
      "https://asmc-bmq.ae/images/gallery/veneer/9veneer.jpg",
      "https://asmc-bmq.ae/images/gallery/veneer/10veneer.jpg",
      "https://asmc-bmq.ae/images/gallery/veneer/11veneer.jpg",
    ],
  },
  implants: {
    label: "Dental Implants",
    images: [
      "https://asmc-bmq.ae/images/gallery/implant/1implant.jpg",
      "https://asmc-bmq.ae/images/gallery/implant/2implant.jpg",
      "https://asmc-bmq.ae/images/gallery/implant/3implant.jpg",
      "https://asmc-bmq.ae/images/gallery/implant/4implant.jpg",
      "https://asmc-bmq.ae/images/gallery/implant/5implant.jpg",
      "https://asmc-bmq.ae/images/gallery/implant/6implant.jpg",
    ],
  },
} as const;

type Cat = keyof typeof CATS;

function GalleryPage() {
  const [active, setActive] = useState<Cat>("orthodontics");
  const cat = CATS[active];
  return (
    <>
      <PageHero
        eyebrow="Real Results"
        title="Our Dental Gallery"
        subtitle="Real results from patients in Al Ain"
        highlights={["Before & After Cases", "Natural Smile Design", "Verified ASMC Work"]}
      />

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
              <img src={src} alt={`${cat.label} case ${i+1} in Al Ain`} loading="lazy" className="w-full h-full object-cover motion-image" onError={(e) => ((e.target as HTMLImageElement).style.opacity = "0.3")} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
