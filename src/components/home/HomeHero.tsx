import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaLink } from "@/components/common/Button";
import { TypingGradient } from "@/components/common/TypingGradient";
import { HeroVisual } from "@/components/home/HeroVisual";

const disciplineIndex = [
  { label: "Web Development", to: "/services" as const, hash: "web-development" },
  { label: "Creative Design", to: "/services" as const, hash: "creative-design" },
  { label: "AI & Automation", to: "/services" as const, hash: "ai-automation" },
  { label: "11 Career Courses", to: "/courses" as const },
] as const;

export function HomeHero() {
  return (
    <section id="hero" className="container-x bg-white pb-12 pt-32 md:pt-40">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4 text-xs font-medium text-muted-foreground">
        <span className="inline-flex items-center gap-2 uppercase tracking-[0.18em]">
          <span className="size-2 rounded-full bg-[var(--color-bright-orange)]" />
          Digital Agency · AI Studio · Tech Academy
        </span>
        <span className="font-mono">Mohali, India · Global Delivery</span>
      </div>

      <h1 className="mt-8 max-w-5xl">
        Build Your <TypingGradient text="Digital" /> Future.
      </h1>

      <div className="mt-10 grid items-start gap-10 border-t border-border pt-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left hairline quick-index list (Sagmetic editorial split) */}
        <nav aria-label="Primary offerings" className="divide-y divide-border border-b border-border">
          {disciplineIndex.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              {...("hash" in item ? { hash: item.hash } : {})}
              className="flex items-center justify-between py-3.5 text-sm font-medium text-navy hover:text-primary"
            >
              <span>{item.label}</span>
              <ArrowRight className="size-4 text-muted-foreground" />
            </Link>
          ))}
        </nav>

        {/* Right intro copy + CTAs */}
        <div>
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            We transform ideas into powerful digital experiences through web development, creative design, and intelligent technology — and train teams with real-world skills.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <CtaLink to="/services">Explore Our Services</CtaLink>
            <CtaLink to="/contact" variant="outline">Let&apos;s Talk</CtaLink>
          </div>
        </div>
      </div>

      <HeroVisual />
    </section>
  );
}
