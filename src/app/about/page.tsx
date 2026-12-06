import type { Metadata } from "next";
import { PageTitle, SectionTitle, TextLink } from "@/components/primitives";
import { Bio, greeting } from "@/lib/profile";
import { site } from "@/lib/site";
import tools from "../../../content/tools/tools.json";

export const metadata: Metadata = {
  title: "About",
  description: "Engineer, trainer and problem solver. What I work on and why I share it here.",
};

/* The sections below the bio are DRAFT copy. Replace with your own words. */
export default function AboutPage() {
  return (
    <>
      <PageTitle>About</PageTitle>

      <section className="mt-8 space-y-5">
        <p>{greeting}</p>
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
          APPSeCONNECT (an iPaaS platform), SBOeConnect, NAVeConnect, B2BMage
          on Magento Commerce, and B2BWoo on WooCommerce.
        </p>
      </section>

      <section className="mt-12">
        <SectionTitle>Why I Write Here</SectionTitle>
        <p>
          I write the way I teach: start with a real problem, show what
          worked, and keep it short. These are working notes from 20 years of
          engineering and 5 years of teaching AI: how I use it day to day, how
          it fits into a tech team, and a short course for learning it from
          the ground up.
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
