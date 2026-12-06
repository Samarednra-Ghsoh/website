import type { Metadata } from "next";
import { Divider, PageTitle, SectionTitle } from "@/components/primitives";
import projects from "../../../content/projects/projects.json";

export const metadata: Metadata = {
  title: "Projects",
  description: "What I am building now, and what I built before.",
};

type Project = { name: string; description: string; href?: string };

function ProjectList({ items }: { items: Project[] }) {
  return (
    <ul className="space-y-4">
      {items.map((project) => (
        <li key={project.name}>
          {project.href ? (
            <a
              href={project.href}
              className="font-bold underline decoration-1 underline-offset-4"
            >
              {project.name}
            </a>
          ) : (
            <span className="font-bold">{project.name}</span>
          )}
          {project.description && (
            <span className="block text-muted">{project.description}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectsPage() {
  const experiments: Project[] = projects.experiments;

  return (
    <>
      <PageTitle>Projects</PageTitle>

      <section className="mt-10">
        <SectionTitle>Current</SectionTitle>
        <ProjectList items={projects.current} />
      </section>

      <Divider />

      <section>
        <SectionTitle>Previously Built</SectionTitle>
        <ProjectList items={projects.previous} />
      </section>

      {experiments.length > 0 && (
        <>
          <Divider />
          <section>
            <SectionTitle>Open-Source AI Experiments</SectionTitle>
            <ProjectList items={experiments} />
          </section>
        </>
      )}
    </>
  );
}
