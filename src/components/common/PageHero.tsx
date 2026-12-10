import { Aurora, Waves } from "./Backdrop";

export function PageHero({ badge, title, text, children }: { badge: string; title: React.ReactNode; text: string; children?: React.ReactNode }) {
  return (
    <section className="grain relative overflow-hidden pb-20 pt-40 md:pb-28 md:pt-48">
      <Aurora />
      <Waves light />
      <div className="container-x relative z-10">
        <span className="hero-badge" data-reveal><span className="dot" />{badge}</span>
        <h1 data-reveal="1" className="mt-6 max-w-5xl text-5xl font-semibold leading-[1] md:text-7xl lg:text-8xl">{title}</h1>
        <p data-reveal="2" className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{text}</p>
        {children}
      </div>
    </section>
  );
}
