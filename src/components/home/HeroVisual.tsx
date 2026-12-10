import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { TypingGradient } from "@/components/common/TypingGradient";

const buildCards = [
  {
    tag: "Web Engineering",
    title: "Custom Websites & Apps",
    desc: "Fast React, Node.js and scalable full-stack platforms.",
    to: "/services" as const,
    hash: "web-development",
  },
  {
    tag: "AI & Workflows",
    title: "AI Automation & Agents",
    desc: "Intelligent assistants, data pipelines and team tools.",
    to: "/services" as const,
    hash: "ai-automation",
  },
  {
    tag: "Brand & Product",
    title: "UI/UX & Design Systems",
    desc: "Clean Figma systems, visual identity and interfaces.",
    to: "/services" as const,
    hash: "creative-design",
  },
  {
    tag: "Career Academy",
    title: "Project-Based Courses",
    desc: "11 hands-on tech, AI, design and marketing tracks.",
    to: "/courses" as const,
  },
] as const;

/** Four white bordered quick-start cards below the hero split (Sagmetic reference pattern). */
export function HeroVisual() {
  return (
    <div className="mt-14 border-t border-border pt-10">
      <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        Start a track
      </span>
      <h3 className="mt-2 font-semibold text-navy">
        What do you need to <TypingGradient text="build?" />
      </h3>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {buildCards.map((card) => (
          <Link
            key={card.title}
            to={card.to}
            {...("hash" in card ? { hash: card.hash } : {})}
            className="flex flex-col justify-between rounded-xl border border-border bg-white p-5 hover:border-primary/50"
          >
            <div>
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                {card.tag}
              </span>
              <p className="mt-2 text-base font-bold text-navy">{card.title}</p>
              <p className="mt-1.5 text-base leading-relaxed text-muted-foreground">
                {card.desc}
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy">
              Explore <ArrowRight className="size-3.5 text-primary" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
