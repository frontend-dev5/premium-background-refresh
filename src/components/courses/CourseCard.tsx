import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Course } from "@/data/courses";

export const toneIcon: Record<Course["tone"], string> = {
  blue: "bg-primary/12 text-primary",
  orange: "bg-accent/18 text-[color-mix(in_oklab,var(--brand-orange)_70%,black)]",
  cyan: "bg-cyan/18 text-primary",
};

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link to="/courses/$slug" params={{ slug: course.slug }} data-reveal className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-soft">
      <span className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60" style={{ background: course.tone === "orange" ? "var(--brand-orange)" : "var(--brand-cyan)" }} />
      <span className={`relative grid size-14 place-items-center rounded-2xl ${toneIcon[course.tone]}`}><course.icon className="size-6" /></span>
      <p className="relative mt-8 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{course.category}</p>
      <h3 className="relative mt-2 text-2xl font-semibold">{course.title}</h3>
      <p className="relative mt-3 flex-1 leading-relaxed text-muted-foreground">{course.tagline}</p>
      <span className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">View Course <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
    </Link>
  );
}
