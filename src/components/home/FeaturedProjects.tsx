import { useState } from "react";
import { projects, type Project } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CtaLink } from "@/components/common/Button";
import { TypingGradient } from "@/components/common/TypingGradient";

export function FeaturedProjects() {
  const [open, setOpen] = useState<Project | null>(null);
  const [a, b, c, d] = projects;
  return (
    <section className="container-x py-28">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionHeading eyebrow="Selected work" title={<>Ideas shaped into <TypingGradient text="products" /></>} text="Sample concept projects that show how we approach design, development and growth." />
        <CtaLink to="/projects" variant="outline">View All Projects</CtaLink>
      </div>
      <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-x-8">
        <div className="flex flex-col gap-12">
          {a && <ProjectCard project={a} tall onOpen={() => setOpen(a)} />}
          {c && <ProjectCard project={c} onOpen={() => setOpen(c)} />}
        </div>
        <div className="flex flex-col gap-12 md:pt-28">
          {b && <ProjectCard project={b} onOpen={() => setOpen(b)} />}
          {d && <ProjectCard project={d} tall onOpen={() => setOpen(d)} />}
        </div>
      </div>
      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
