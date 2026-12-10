export function PageHero({ badge, title, text, children }: { badge: string; title: React.ReactNode; text: string; children?: React.ReactNode }) {
  return (
    <section id="page-hero" className="container-x bg-white pb-14 pt-36 md:pt-44">
      <div className="border-b border-border pb-12">
        <span className="hero-badge"><span className="dot" />{badge}</span>
        <h1 className="mt-6 max-w-5xl">{title}</h1>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{text}</p>
        {children}
      </div>
    </section>
  );
}
