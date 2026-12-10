import { CtaLink } from "./Button";
import { Aurora, Waves } from "./Backdrop";

export function FinalCTA({ title = "Have an Idea? Let's Build Something Great.", text = "Tell us what you're planning. We'll help you shape it, design it and bring it to life." }: { title?: string; text?: string }) {
  return (
    <section className="container-x py-24">
      <div className="section-dark grain relative overflow-hidden rounded-[2.5rem] px-6 py-20 text-center md:px-16 md:py-28">
        <Aurora />
        <Waves />
        <div className="relative z-10 mx-auto max-w-3xl">
          <h2 data-reveal className="text-4xl font-semibold leading-[1.05] md:text-6xl">{title}</h2>
          <p data-reveal="1" className="mx-auto mt-6 max-w-xl text-lg text-navy-foreground/70">{text}</p>
          <div data-reveal="2" className="mt-10 flex flex-wrap justify-center gap-3">
            <CtaLink to="/contact" variant="accent">Start a Project</CtaLink>
            <CtaLink to="/services" variant="light">Explore Services</CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}
