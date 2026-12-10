import { createFileRoute, notFound } from "@tanstack/react-router";
import { courses } from "@/data/courses";
import { PageHero } from "@/components/common/PageHero";
import { FinalCTA } from "@/components/common/FinalCTA";

export const Route = createFileRoute("/courses/$slug")({
  loader: ({ params }) => {
    const course = courses.find((c) => c.slug === params.slug);
    if (!course) throw notFound();
    return { slug: course.slug };
  },
  head: ({ loaderData }) => {
    const c = courses.find((x) => x.slug === loaderData?.slug);
    const t = c ? `${c.title} Course — Breep Sofbiz` : "Course — Breep Sofbiz";
    return { meta: [{ title: t }, { name: "description", content: c?.tagline ?? "Course" }, { property: "og:title", content: t }, { property: "og:description", content: c?.tagline ?? "Course" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  errorComponent: () => <p className="container-x py-40">Something went wrong.</p>,
  notFoundComponent: () => <p className="container-x py-40">Course not found.</p>,
  component: CoursePage,
});

function CoursePage() {
  const { slug } = Route.useLoaderData();
  const c = courses.find((x) => x.slug === slug)!;
  return (
    <div>
      <PageHero badge={c.category} title={c.title} text={c.tagline} />
      <section id="course-details" className="container-x grid gap-12 py-16 lg:grid-cols-2">
        <div><h2 className="text-3xl font-semibold">Overview</h2><p className="mt-4 leading-relaxed text-muted-foreground">{c.overview}</p>
          <h3 className="mt-10 text-2xl font-semibold">What you'll learn</h3><ul className="mt-4 list-disc space-y-2 pl-5">{c.learn.map((l) => <li key={l}>{l}</li>)}</ul></div>
        <div><h2 className="text-3xl font-semibold">Curriculum</h2><ol className="mt-4 space-y-3">{c.modules.map((m, i) => <li key={m.title} className="rounded-2xl border border-border bg-card p-5"><span className="text-sm text-primary">Module {i + 1}</span><p className="font-semibold">{m.title}</p><p className="text-base text-muted-foreground">{m.topics}</p></li>)}</ol></div>
      </section>
      <FinalCTA title={`Interested in ${c.title}?`} text="Send us an enquiry and we'll share current batch details." />
    </div>
  );
}
