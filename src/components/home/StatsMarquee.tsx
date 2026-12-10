import { Asterisk } from "lucide-react";
import { Marquee } from "@/components/common/Marquee";

const stats = [["100%", "Quality of Work"], ["200+", "Applications Built"], ["35+", "Engineers & Designers"], ["10+", "Years of Experience"], ["95%", "Client Retention"], ["24/7", "Production Support"]] as const;

export function StatsMarquee() {
  return (
    <section className="bg-navy py-8 text-white">
      <Marquee>
        {stats.map(([n, l]) => (
          <div key={l} className="flex shrink-0 items-center gap-4 whitespace-nowrap">
            <span className="text-4xl font-semibold text-white md:text-5xl">{n}</span>
            <span className="text-lg text-white/85">{l}</span>
            <Asterisk className="ml-8 size-6 text-accent" />
          </div>
        ))}
      </Marquee>
    </section>
  );
}
