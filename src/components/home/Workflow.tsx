import { Search, PenTool, Code2, Rocket } from "lucide-react";
import { Waves } from "@/components/common/Backdrop";

const steps = [
  { icon: Search, title: "Discover", text: "We learn your goals, audience and challenges." },
  { icon: PenTool, title: "Plan & Design", text: "A clear roadmap and designs you can see and react to." },
  { icon: Code2, title: "Develop", text: "We build, test and refine with regular check-ins." },
  { icon: Rocket, title: "Launch & Grow", text: "Go live, measure, and keep improving together." },
];

export function Workflow({ dark = true }: { dark?: boolean }) {
  return (
    <section className={dark ? "section-dark grain py-28" : "relative py-28"}>
      <Waves light={!dark} />
      <div className="container-x relative z-10">
        <p data-reveal className={`mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${dark ? "text-cyan" : "text-primary"}`}><span className="h-px w-8 bg-current" /> How we work</p>
        <h2 data-reveal="1" className="max-w-3xl text-4xl font-semibold leading-[1.05] md:text-6xl">Four steps from idea to impact</h2>
        <div className="relative mt-16 grid gap-6 md:grid-cols-4">
          <div className={`absolute left-0 right-0 top-7 hidden h-px md:block ${dark ? "bg-white/15" : "bg-border"}`} />
          {steps.map((s, i) => (
            <div key={s.title} data-reveal={i} className="relative">
              <span className="relative z-10 grid size-14 place-items-center rounded-full bg-brand-gradient text-primary-foreground shadow-glow"><s.icon className="size-5" /></span>
              <p className={`mt-6 text-sm tabular-nums ${dark ? "text-navy-foreground/50" : "text-muted-foreground"}`}>0{i + 1}</p>
              <h3 className="mt-1 text-2xl font-semibold">{s.title}</h3>
              <p className={`mt-3 leading-relaxed ${dark ? "text-navy-foreground/65" : "text-muted-foreground"}`}>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
