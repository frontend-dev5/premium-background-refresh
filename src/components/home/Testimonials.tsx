import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

// Sample placeholders — replace with real client testimonials.
const samples = [
  { text: "Your client's words about working with Breep Sofbiz will appear here.", name: "Client name", role: "Role, Company" },
  { text: "Add a short, genuine testimonial describing the project and its outcome.", name: "Client name", role: "Role, Company" },
  { text: "Real feedback builds trust — swap this placeholder for an actual review.", name: "Client name", role: "Role, Company" },
];

export function Testimonials() {
  return (
    <section className="container-x py-28">
      <SectionHeading center eyebrow="Testimonials" title="What our clients say" text="Sample placeholders — real testimonials coming soon." />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {samples.map((t, i) => (
          <figure key={i} data-reveal={i} className="relative rounded-[1.75rem] border border-dashed border-border bg-card p-8">
            <span className="absolute right-6 top-6 rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">Sample</span>
            <Quote className="size-8 text-accent" />
            <blockquote className="mt-6 text-lg leading-relaxed">{t.text}</blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <span className="size-11 rounded-full bg-brand-gradient" />
              <span><span className="block font-semibold">{t.name}</span><span className="text-sm text-muted-foreground">{t.role}</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
