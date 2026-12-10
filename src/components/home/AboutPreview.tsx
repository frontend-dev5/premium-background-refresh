import { Lightbulb, Layers, Rocket } from "lucide-react";
import { CtaLink } from "@/components/common/Button";
import { Counter } from "@/components/common/Counter";

const badges = [
  { icon: Lightbulb, t: "Creative thinking", c: "left-5 bottom-5" },
  { icon: Layers, t: "Smart technology", c: "right-5 top-5" },
  { icon: Rocket, t: "Meaningful results", c: "right-5 bottom-5" },
] as const;

const highlights = [
  { to: 10, suffix: "+", label: "Years" },
  { to: 35, suffix: "+", label: "Experts" },
  { to: 24, suffix: "/7", label: "Support" },
] as const;

export function AboutPreview() {
  return (
    <section className="container-x grid items-center gap-16 py-28 lg:grid-cols-2">
      <div className="group relative order-2 aspect-[4/3.4] overflow-hidden rounded-[2rem] bg-secondary shadow-soft lg:order-1">
        <img
          src="/images/about-team.jpg"
          alt="Breep Sofbiz designers and developers collaborating around laptops"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,20,26,0.08) 0%, rgba(13,20,26,0.38) 100%)",
          }}
        />
        {badges.map(({ icon: Icon, t, c }, i) => (
          <div
            key={t}
            className={`glass float-y absolute flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-foreground shadow-soft d${i + 1} ${c}`}
          >
            <Icon className="size-4 text-primary" /> {t}
          </div>
        ))}
      </div>
      <div className="order-1 lg:order-2">
        <p data-reveal className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <span className="h-px w-8 bg-current" /> Who we are
        </p>
        <h2 data-reveal="1">Creative Thinking. Smart Technology. Meaningful Results.</h2>
        <p data-reveal="2" className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Breep Sofbiz brings designers, developers and digital marketers together under one roof. We listen first, shape a clear plan, then design and build experiences that work hard for your business — from the first sketch to long after launch.
        </p>
        <div data-reveal="3" className="mt-8 grid grid-cols-3 gap-4 border-y border-border py-6">
          {highlights.map((item) => (
            <div key={item.label}>
              <p className="text-3xl font-semibold">
                <Counter to={item.to} suffix={item.suffix} />
              </p>
              <p className="text-sm text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
        <div data-reveal="4" className="mt-8">
          <CtaLink to="/about">More About Us</CtaLink>
        </div>
      </div>
    </section>
  );
}
