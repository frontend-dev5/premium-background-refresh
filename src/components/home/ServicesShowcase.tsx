import { useState } from "react";
import { Check } from "lucide-react";
import { services } from "@/data/services";
import { CtaLink } from "@/components/common/Button";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TypingGradient } from "@/components/common/TypingGradient";
import { cn } from "@/lib/utils";

export const toneBg: Record<string, string> = {
  blue: "radial-gradient(70% 80% at 100% 0%, color-mix(in oklab, var(--color-primary-blue) 55%, transparent), transparent 70%)",
  orange: "radial-gradient(70% 80% at 100% 0%, color-mix(in oklab, var(--color-accent-orange) 45%, var(--color-bright-orange) 20%), transparent 70%)",
  cyan: "radial-gradient(70% 80% at 100% 0%, color-mix(in oklab, var(--color-light-cyan) 50%, transparent), transparent 70%)",
  mix: "radial-gradient(60% 70% at 100% 0%, color-mix(in oklab, var(--color-bright-orange) 40%, var(--color-accent-orange) 20%), transparent 70%), radial-gradient(60% 70% at 0% 100%, color-mix(in oklab, var(--color-primary-blue) 45%, transparent), transparent 70%)",
};

export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const s = services[active] ?? services[0]!;
  return (
    <section className="container-x py-24">
      <SectionHeading eyebrow="What we do" title={<>Services built around <TypingGradient text="your growth" /></>} />
      <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.3fr]">
        <div className="flex flex-col justify-center" role="tablist" aria-label="Services">
          {services.map((item, i) => (
            <button
              key={item.id}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={cn("group relative flex items-center gap-5 border-b border-border py-6 text-left transition-colors", i === active ? "text-foreground" : "text-foreground/45 hover:text-foreground/80")}
            >
              <span className={cn("absolute bottom-[-1px] left-0 h-0.5 bg-brand-gradient transition-all duration-700", i === active ? "w-full" : "w-0")} />
              <span className="text-sm font-medium tabular-nums">{item.num}</span>
              <span className="text-2xl font-semibold md:text-3xl">{item.title}</span>
            </button>
          ))}
        </div>
        <div key={s.id} className="section-dark grain animate-in fade-in slide-in-from-bottom-4 relative min-h-[460px] overflow-hidden rounded-[2rem] p-8 duration-700 md:p-12" role="tabpanel">
          <div className="absolute inset-0" style={{ background: toneBg[s.tone] }} />
          <s.icon className="absolute -bottom-10 -right-10 size-72 text-white/[0.06]" strokeWidth={1} />
          <div className="relative z-10 flex h-full flex-col">
            <span className="glass-dark grid size-14 place-items-center rounded-2xl"><s.icon className="size-6 text-accent" /></span>
            <p className="mt-8 text-sm text-navy-foreground/55">{s.num} / 04</p>
            <h3 className="mt-2 text-3xl font-semibold md:text-4xl">{s.title}</h3>
            <p className="mt-4 max-w-xl leading-relaxed text-navy-foreground/75">{s.description}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {s.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm"><span className="grid size-6 place-items-center rounded-full bg-accent text-accent-foreground"><Check className="size-3.5" /></span>{f}</li>
              ))}
            </ul>
            <div className="mt-auto pt-10"><CtaLink to="/services" hash={s.id} variant="light">Explore {s.title}</CtaLink></div>
          </div>
        </div>
      </div>
    </section>
  );
}
