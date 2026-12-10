import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { PageHero } from "@/components/common/PageHero";
import { FinalCTA } from "@/components/common/FinalCTA";
import { AboutPreview } from "@/components/home/AboutPreview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Workflow } from "@/components/home/Workflow";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Us — Breep Sofbiz" }, { name: "description", content: "Designers, developers and marketers building meaningful digital results." }, { property: "og:title", content: "About Us — Breep Sofbiz" }, { property: "og:description", content: "Designers, developers and marketers building meaningful digital results." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Page,
});

function Page() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref}>
      <PageHero badge="About Us" title="About Us" text="Designers, developers and marketers building meaningful digital results." />
      <AboutPreview /><WhyChooseUs /><Workflow />
      <FinalCTA />
    </div>
  );
}
