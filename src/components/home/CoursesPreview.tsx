import { courses } from "@/data/courses";
import { CourseCard } from "@/components/courses/CourseCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CtaLink } from "@/components/common/Button";

const featured = ["web-development", "web-designing", "digital-marketing"];

export function CoursesPreview() {
  return (
    <section className="bg-secondary/60 py-28">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading eyebrow="Learn with us" title="Courses that build real-world skills" text="Practical, project-based training taught by people who do this work every day." />
          <CtaLink to="/courses" variant="outline">View All Courses</CtaLink>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {courses.filter((c) => featured.includes(c.slug)).map((c) => <CourseCard key={c.slug} course={c} />)}
        </div>
      </div>
    </section>
  );
}
