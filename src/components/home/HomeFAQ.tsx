import { FAQ } from "@/components/common/FAQ";
import { SectionHeading } from "@/components/common/SectionHeading";
import { faqs } from "@/data/faqs";

export function HomeFAQ({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <section className="container-x grid gap-12 py-24 lg:grid-cols-[1fr_1.4fr]">
      <SectionHeading eyebrow="FAQ" title="Questions, answered" text="Can't find what you're looking for? Reach out — we're happy to help." />
      <FAQ items={items} />
    </section>
  );
}
