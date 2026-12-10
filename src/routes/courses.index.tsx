import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { PageHero } from "@/components/common/PageHero";
import { FinalCTA } from "@/components/common/FinalCTA";
import { courses } from "@/data/courses";
import { CourseCard } from "@/components/courses/CourseCard";

export const Route = createFileRoute("/courses/")({
  head: () => ({ meta: [{ title: "Courses — Breep Sofbiz" }, { name: "description", content: "Practical, project-based courses in technology and design." }, { property: "og:title", content: "Courses — Breep Sofbiz" }, { property: "og:description", content: "Practical, project-based courses in technology and design." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Page,
});

function Page() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref}>
      <PageHero badge="Courses" title="Courses" text="Practical, project-based courses in technology and design." />
      <section id="courses-list" className="container-x grid gap-6 py-20 md:grid-cols-3">{courses.map((c) => <CourseCard key={c.slug} course={c} />)}</section>
      <FinalCTA />
    </div>
  );
}
