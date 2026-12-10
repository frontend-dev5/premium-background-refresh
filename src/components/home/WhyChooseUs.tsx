import { Gem, Sparkles, Cpu, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TypingGradient } from "@/components/common/TypingGradient";

const points = [
  { icon: Gem, title: "Quality", text: "Careful craft at every step — clean code, polished design and thorough testing." },
  { icon: Sparkles, title: "Creativity", text: "Ideas that make your brand memorable instead of blending into templates." },
  { icon: Cpu, title: "Technology", text: "Modern, reliable tools chosen for speed, security and room to grow." },
  { icon: TrendingUp, title: "Business growth", text: "Every decision tied back to the outcomes that matter to your business." },
];

export function WhyChooseUs() {
  return (
    <section className="container-x py-28">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow="Why Breep Sofbiz" title={<>A partner that cares about <TypingGradient text="the result" /></>} text="We don't just deliver files and disappear. We work alongside you to build something that keeps paying off." />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {points.map((p, i) => (
            <div key={p.title} data-reveal={i} className={`group relative overflow-hidden rounded-[1.75rem] border border-border bg-card p-8 transition-all duration-500 hover:shadow-soft ${i % 2 ? "sm:translate-y-12" : ""}`}>
              <span className="text-7xl font-semibold text-foreground/[0.05]">0{i + 1}</span>
              <span className="mt-4 grid size-12 place-items-center rounded-xl bg-brand-gradient text-primary-foreground"><p.icon className="size-5" /></span>
              <h3 className="mt-6 text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
