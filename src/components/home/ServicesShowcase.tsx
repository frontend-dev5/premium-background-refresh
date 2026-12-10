import { useState } from "react";
import { Check } from "lucide-react";
import { services } from "@/data/services";
import { CtaLink } from "@/components/common/Button";
import { TypingGradient } from "@/components/common/TypingGradient";
import { cn } from "@/lib/utils";

export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const s = services[active] ?? services[0]!;

  return (
    <section id="services" className="container-x bg-white py-20">
      {/* Numbered editorial split header */}
      <div className="grid gap-8 border-t border-border pt-12 lg:grid-cols-[0.42fr_1fr]">
        <div>
          <span className="text-5xl font-bold leading-none text-primary md:text-6xl">01</span>
          <span className="mt-2 block font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Disciplines
          </span>
        </div>
        <div>
          <h2>
            Services built around <TypingGradient text="your growth" />
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Four focused capabilities delivered by one integrated team — from discovery and UI design to production engineering and marketing.
          </p>
        </div>
      </div>

      {/* Unified horizontal tabination container */}
      <div className="mt-12 overflow-hidden rounded-xl border border-border bg-white shadow-soft">
        <div
          className="grid grid-cols-1 divide-y divide-border border-b border-border sm:grid-cols-4 lg:grid-cols-4 lg:divide-x lg:divide-y-0"
          role="tablist"
          aria-label="Services"
        >
          {services.map((item, i) => {
            const isActive = i === active;
            return (
              <button
                key={item.id}
                id={`service-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`service-panel-${item.id}`}
                onClick={() => setActive(i)}
                className={cn(
                  "relative flex flex-col items-start gap-2 bg-white px-6 py-5 text-left",
                  isActive
                    ? "text-navy"
                    : "text-foreground/60 hover:text-navy",
                )}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2.5px] bg-primary"
                  />
                )}
                <div className="flex w-full items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                    {item.num}
                  </span>
                  <span
                    className={cn(
                      "grid size-8 place-items-center rounded-lg border",
                      isActive
                        ? "border-primary/40 bg-primary/10 text-primary"
                        : "border-border bg-white text-muted-foreground",
                    )}
                  >
                    <item.icon className="size-4" />
                  </span>
                </div>
                <span className="text-base font-bold leading-snug text-navy">
                  {item.title}
                </span>
                <span className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {item.short}
                </span>
              </button>
            );
          })}
        </div>

        <div
          key={s.id}
          id={`service-panel-${s.id}`}
          role="tabpanel"
          aria-labelledby={`service-tab-${s.id}`}
          className="grid items-center gap-8 p-8 md:p-10 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              {s.num} / 04 · Service Overview
            </span>
            <h3 className="mt-3 font-semibold text-navy">{s.title}</h3>
            <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
              {s.description}
            </p>
            <div className="mt-8">
              <CtaLink to="/services" hash={s.id}>
                Explore {s.title}
              </CtaLink>
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {s.features.map((f) => (
              <li
                key={f}
                className="flex items-center gap-3 rounded-lg border border-border bg-white px-4 py-3.5 text-sm font-medium text-navy"
              >
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  <Check className="size-3.5" />
                </span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
