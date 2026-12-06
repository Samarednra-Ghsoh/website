import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { mdxComponents } from "@/components/mdx";
import { BackLink, Divider, PageTitle, Tag } from "@/components/primitives";
import { formatDate, getPost, posts } from "@/lib/source";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(
  props: PageProps<"/writing/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/writing/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/writing/${post.slug}`,
      publishedTime: post.date,
    },
  };
}

export default async function ArticlePage(props: PageProps<"/writing/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const Body = post.body;

  return (
    <article>
      <BackLink href="/writing">Back to writing</BackLink>

      <div className="mb-4 mt-8 flex items-baseline justify-between gap-4 text-sm text-muted">
        <time dateTime={post.date}>Published: {formatDate(post.date)}</time>
        <span>
          {post.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </span>
      </div>

      <PageTitle>{post.title}</PageTitle>

      <div className="mt-8">
        <Body components={mdxComponents} />
      </div>

      <Divider />
    </article>
  );
}
