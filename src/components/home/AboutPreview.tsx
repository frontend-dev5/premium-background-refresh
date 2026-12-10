import { Lightbulb, Layers, Rocket } from "lucide-react";
import { CtaLink } from "@/components/common/Button";

export function AboutPreview() {
  return (
    <section className="container-x grid items-center gap-16 py-28 lg:grid-cols-2">
      <div className="relative order-2 aspect-[4/3.4] overflow-hidden rounded-[2rem] bg-secondary lg:order-1" aria-hidden>
        <div className="absolute inset-0" style={{ background: "radial-gradient(60% 60% at 30% 30%, color-mix(in oklab, var(--brand-cyan) 45%, transparent), transparent), radial-gradient(50% 50% at 80% 80%, color-mix(in oklab, var(--brand-orange) 40%, transparent), transparent)" }} />
        <div className="orb float-y absolute left-[12%] top-[14%] size-40 md:size-56" />
        <div className="orb orb-orange float-y d2 absolute bottom-[14%] right-[14%] size-24 md:size-32" />
        {[{ icon: Lightbulb, t: "Creative thinking", c: "left-[8%] bottom-[12%]" }, { icon: Layers, t: "Smart technology", c: "right-[8%] top-[12%]" }, { icon: Rocket, t: "Meaningful results", c: "left-[40%] top-[48%]" }].map(({ icon: Icon, t, c }, i) => (
          <div key={t} className={`glass float-y absolute flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-soft d${i + 1} ${c}`}>
            <Icon className="size-4 text-primary" /> {t}
          </div>
        ))}
      </div>
      <div className="order-1 lg:order-2">
        <p data-reveal className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary"><span className="h-px w-8 bg-current" /> Who we are</p>
        <h2 data-reveal="1" className="text-4xl font-semibold leading-[1.05] md:text-6xl">Creative Thinking. Smart Technology. Meaningful Results.</h2>
        <p data-reveal="2" className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Breep Sofbiz brings designers, developers and digital marketers together under one roof. We listen first, shape a clear plan, then design and build experiences that work hard for your business — from the first sketch to long after launch.
        </p>
        <div data-reveal="3" className="mt-8 grid grid-cols-3 gap-4 border-y border-border py-6">
          {[["10+", "Years"], ["35+", "Experts"], ["24/7", "Support"]].map(([n, l]) => (
            <div key={l}><p className="text-3xl font-semibold">{n}</p><p className="text-sm text-muted-foreground">{l}</p></div>
          ))}
        </div>
        <div data-reveal="4" className="mt-8"><CtaLink to="/about">More About Us</CtaLink></div>
      </div>
    </section>
  );
}
