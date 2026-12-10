import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { PageHero } from "@/components/common/PageHero";
import { FinalCTA } from "@/components/common/FinalCTA";


export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — Breep Sofbiz" }, { name: "description", content: "Tell us about your project — email info@breepsobiz.com." }, { property: "og:title", content: "Contact — Breep Sofbiz" }, { property: "og:description", content: "Tell us about your project — email info@breepsobiz.com." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Page,
});

function Page() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref}>
      <PageHero badge="Contact" title="Contact" text="Tell us about your project — email info@breepsobiz.com." />
      <section id="contact-info" className="container-x py-16 text-lg">Email us at <a className="text-primary underline" href="mailto:info@breepsobiz.com">info@breepsobiz.com</a>. A full contact form is coming next.</section>
      <FinalCTA />
    </div>
  );
}
