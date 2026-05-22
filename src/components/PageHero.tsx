type PageHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  highlights?: string[];
};

export function PageHero({ eyebrow, title, subtitle, highlights = [] }: PageHeroProps) {
  return (
    <section className="page-hero page-hero--inner">
      <div className="page-hero__veil" aria-hidden />
      <div className="page-hero__orb page-hero__orb--teal" aria-hidden />
      <div className="page-hero__orb page-hero__orb--gold" aria-hidden />
      <div className="page-hero__ring page-hero__ring--left" aria-hidden />
      <div className="page-hero__ring page-hero__ring--right" aria-hidden />

      <div className="container-x relative z-10 text-center max-w-4xl mx-auto">
        <span className="hero-chip motion-pop">{eyebrow}</span>
        <h1 className="hero-title mt-6 motion-fade-up motion-sheen">{title}</h1>
        <p className="hero-sub mt-5 motion-fade-up">{subtitle}</p>
        {highlights.length > 0 ? (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {highlights.map((item) => (
              <span key={item} className="hero-pill motion-pop">
                {item}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
