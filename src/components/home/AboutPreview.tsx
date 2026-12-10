import { CtaLink } from "@/components/common/Button";
import { Counter } from "@/components/common/Counter";

const metricCards = [
  { to: 10, suffix: "+", label: "Years Building Products", detail: "Sustained engineering, brand, and training experience." },
  { to: 35, suffix: "+", label: "Engineers & Designers", detail: "In-house specialists collaborating across disciplines." },
  { to: 497, suffix: "+", label: "Projects Completed", detail: "Web apps, stores, AI tools, and brand systems shipped." },
  { to: 24, suffix: "/7", label: "Ongoing Support", detail: "Dedicated maintenance and post-launch optimization." },
] as const;

export function AboutPreview() {
  return (
    <section id="about" className="container-x bg-white py-20">
      <div className="grid items-center gap-12 border-t border-border pt-14 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span className="h-px w-8 bg-current" /> Who we are
          </span>
          <h2>We build intelligent solutions that move businesses forward.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Breep Sofbiz brings designers, developers and digital marketers together under one roof. We listen first, shape a clear plan, then design and build experiences that work hard for your business — from the first sketch to long after launch.
          </p>
          <div className="mt-8">
            <CtaLink to="/about">More About Us</CtaLink>
          </div>
        </div>

        {/* Devex Hub-style 2x2 white bordered stat cards with animated counters */}
        <div className="grid gap-4 sm:grid-cols-2">
          {metricCards.map((item) => (
            <div key={item.label} className="rounded-xl border border-border bg-white p-6">
              <p className="text-3xl font-bold text-navy md:text-4xl">
                <Counter to={item.to} suffix={item.suffix} />
              </p>
              <span className="mt-2 block text-sm font-semibold text-navy">{item.label}</span>
              <p className="mt-1.5 text-base leading-relaxed text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
