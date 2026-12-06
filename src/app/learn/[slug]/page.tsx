import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mdxComponents } from "@/components/mdx";
import { BackLink, Divider, PageTitle, Tag } from "@/components/primitives";
import { Toc } from "@/components/toc";
import { getModule, modules } from "@/lib/source";

export const dynamicParams = false;

export function generateStaticParams() {
  return modules.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata(
  props: PageProps<"/learn/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const entry = getModule(slug);
  if (!entry) return {};

  return {
    title: entry.doc.title,
    description: entry.doc.description,
    alternates: { canonical: `/learn/${entry.doc.slug}` },
  };
}

export default async function LearnModulePage(props: PageProps<"/learn/[slug]">) {
  const { slug } = await props.params;
  const entry = getModule(slug);
  if (!entry) notFound();

  const { doc, previous, next } = entry;
  const Body = doc.body;

  return (
    <article className="relative">
      {/* Sits beside the reading column on wide screens only. */}
      <aside className="absolute left-full top-0 ml-12 hidden h-full w-52 xl:block">
        <Toc items={doc.toc} />
      </aside>

      <BackLink href="/learn">Back to learn</BackLink>

      <div className="mb-4 mt-8 text-sm">
        <Tag>learn</Tag>
      </div>

      <PageTitle>{doc.title}</PageTitle>
      <p className="mt-4 text-muted">{doc.description}</p>

      <div className="mt-8">
        <Body components={mdxComponents} />
      </div>

      <Divider />

      <nav aria-label="Modules" className="flex justify-between gap-6 text-sm">
        {previous ? (
          <Link href={`/learn/${previous.slug}`} className="text-muted hover:text-fg">
            {"<-"} Previous
            <span className="mt-1 block text-fg">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/learn/${next.slug}`} className="text-right text-muted hover:text-fg">
            Next {"->"}
            <span className="mt-1 block text-fg">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
