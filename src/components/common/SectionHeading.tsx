import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, text, center, className }: { eyebrow: string; title: React.ReactNode; text?: string; center?: boolean; className?: string }) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      <p data-reveal className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        <span className="h-px w-8 bg-current" /> {eyebrow}
      </p>
      <h2 data-reveal="1" className="text-4xl font-semibold leading-[1.05] md:text-5xl lg:text-6xl">{title}</h2>
      {text && <p data-reveal="2" className="mt-5 text-lg leading-relaxed opacity-70">{text}</p>}
    </div>
  );
}
