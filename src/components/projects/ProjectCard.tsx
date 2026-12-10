import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const hues: Record<Project["hue"], string> = {
  blue: "radial-gradient(80% 90% at 20% 10%, var(--brand-cyan), var(--brand-blue) 55%, oklch(0.3 0.07 245))",
  orange: "radial-gradient(80% 90% at 80% 10%, oklch(0.88 0.12 80), var(--brand-orange) 55%, oklch(0.5 0.14 45))",
  cyan: "radial-gradient(80% 90% at 30% 20%, oklch(0.93 0.06 200), var(--brand-cyan) 50%, var(--brand-blue))",
  navy: "radial-gradient(70% 80% at 70% 20%, var(--brand-blue), var(--brand-navy) 70%)",
};

export function ProjectCard({ project, tall, onOpen }: { project: Project; tall?: boolean; onOpen?: () => void }) {
  return (
    <article className="group" data-reveal>
      <button type="button" onClick={onOpen} className="block w-full text-left" aria-label={`View ${project.title}`}>
        <div className={cn("grain relative overflow-hidden rounded-[1.75rem]", tall ? "aspect-[4/5]" : "aspect-[4/3]")} style={{ background: hues[project.hue] }}>
          {/* Browser mockup */}
          <div className="absolute inset-x-[10%] top-[14%] bottom-0 rounded-t-2xl bg-card/90 shadow-soft transition-transform duration-700 group-hover:-translate-y-3">
            <div className="flex gap-1.5 border-b border-border p-3"><span className="size-2.5 rounded-full bg-destructive/60" /><span className="size-2.5 rounded-full bg-accent" /><span className="size-2.5 rounded-full bg-primary/60" /></div>
            <div className="space-y-3 p-5">
              <div className="h-3 w-1/3 rounded-full bg-foreground/80" />
              <div className="h-2 w-2/3 rounded-full bg-muted-foreground/30" />
              <div className="h-2 w-1/2 rounded-full bg-muted-foreground/30" />
              <div className="grid grid-cols-3 gap-2 pt-3">{[0, 1, 2].map((k) => <div key={k} className="aspect-square rounded-lg" style={{ background: hues[project.hue], opacity: 0.35 + k * 0.2 }} />)}</div>
            </div>
          </div>
          <span className="absolute left-4 top-4 rounded-full bg-card/85 px-3 py-1 text-xs font-medium backdrop-blur">Concept</span>
          <span className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-card text-foreground opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100"><ArrowUpRight className="size-5" /></span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">{project.category}</p>
            <h3 className="mt-1.5 text-2xl font-semibold">{project.title}</h3>
            <p className="mt-2 text-muted-foreground">{project.description}</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">{project.tags.map((t) => <span key={t} className="rounded-full border border-border px-3 py-1 text-xs">{t}</span>)}</div>
      </button>
    </article>
  );
}
