import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { PageHero } from "@/components/common/PageHero";
import { FinalCTA } from "@/components/common/FinalCTA";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";

export const Route = createFileRoute("/projects")({
  head: () => ({ meta: [{ title: "Projects — Breep Sofbiz" }, { name: "description", content: "Sample concept projects across web, design, AI and marketing." }, { property: "og:title", content: "Projects — Breep Sofbiz" }, { property: "og:description", content: "Sample concept projects across web, design, AI and marketing." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Page,
});

function Page() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref}>
      <PageHero badge="Projects" title="Projects" text="Sample concept projects across web, design, AI and marketing." />
      <FeaturedProjects showAll />
      <FinalCTA />
    </div>
  );
}
