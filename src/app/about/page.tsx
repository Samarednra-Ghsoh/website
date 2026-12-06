import type { Metadata } from "next";
import { PageTitle, SectionTitle, TextLink } from "@/components/primitives";
import { Bio } from "@/lib/profile";
import { site } from "@/lib/site";
import projects from "../../../content/projects/projects.json";
import tools from "../../../content/tools/tools.json";

export const metadata: Metadata = {
  title: "About",
  description: "Who I am, what I work on, and why I write here.",
};

/* DRAFT copy: written from the facts in DESIGN.md §6. Replace with your own words. */
export default function AboutPage() {
  return (
    <>
      <PageTitle>About</PageTitle>

      <section className="mt-8 space-y-5">
        <p>Hi, I’m Samarendra.</p>
        <Bio />
      </section>

      <section className="mt-12">
        <SectionTitle>Currently Working On</SectionTitle>
        <p>
          appse ai, at APPSeCONNECT Corp. Most of my week goes into the
          product, and into working out where coding agents help a team and
          where they get in the way.
        </p>
      </section>

      <section className="mt-12">
        <SectionTitle>Previously Built</SectionTitle>
        <p>
          {projects.previous.map((project) => project.name).join(", ")}. More
          on the <TextLink href="/projects">projects page</TextLink>.
        </p>
      </section>

      <section className="mt-12">
        <SectionTitle>Why I Write Here</SectionTitle>
        <p>
          I have written code for 20 years and taught AI for 5. This is where
          I keep the notes: how I use AI day to day, how it fits into a tech
          team, and a short course for learning it from the ground up.
        </p>
      </section>

      <section className="mt-12">
        <SectionTitle>Tools I Reach For</SectionTitle>
        <p>
          {tools
            .slice(0, 4)
            .map((tool) => tool.name)
            .join(", ")}
          . The full list, with opinions, is on the{" "}
          <TextLink href="/tools">tools page</TextLink>.
        </p>
      </section>

      <section className="mt-12">
        <SectionTitle>Say Hello</SectionTitle>
        <p>
          Email is best:{" "}
          <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>.
        </p>
      </section>
    </>
  );
}
