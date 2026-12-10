import { Marquee } from "@/components/common/Marquee";
import { Aurora } from "@/components/common/Backdrop";

const row1 = ["React", "JavaScript", "TypeScript", "HTML", "CSS", "Node.js", "PHP", "WordPress"];
const row2 = ["Shopify", "Python", "AI", "Machine Learning", "Figma", "SEO", "Google Analytics"];

export function TechnologySection() {
  return (
    <section className="section-dark grain py-28">
      <Aurora dim />
      <div className="container-x relative z-10 grid gap-8 lg:grid-cols-2 lg:items-end">
        <div>
          <p data-reveal className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan"><span className="h-px w-8 bg-current" /> Expertise</p>
          <h2 data-reveal="1" className="text-4xl font-semibold leading-[1.05] md:text-6xl">The tools behind <span className="text-gradient">every build</span></h2>
        </div>
        <p data-reveal="2" className="text-lg leading-relaxed text-navy-foreground/65 lg:max-w-md lg:justify-self-end">We pick proven, modern technology for each project — so what we build is fast, maintainable and ready to grow.</p>
      </div>
      <div className="relative z-10 mt-16 flex flex-col gap-5">
        {[row1, row2].map((row, r) => (
          <Marquee key={r} reverse={r === 1} speed={40}>
            {row.map((t, i) => (
              <span key={t} className="glass-dark flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full px-7 py-4 text-lg font-medium">
                <span className="size-2.5 rounded-full" style={{ background: i % 2 ? "var(--brand-orange)" : "var(--brand-cyan)" }} />{t}
              </span>
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}
