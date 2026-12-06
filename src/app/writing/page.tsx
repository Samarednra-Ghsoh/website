import type { Metadata } from "next";
import { Suspense } from "react";
import { PageTitle, PostList } from "@/components/primitives";
import { WritingIndex } from "@/components/writing-index";
import { posts } from "@/lib/source";

export const metadata: Metadata = {
  title: "Writing",
  description: "Everything I have written here, newest first.",
};

export default function WritingPage() {
  // Only plain fields cross into the client filter.
  const rows = posts.map(({ slug, date, title, tags }) => ({
    slug,
    date,
    title,
    tags,
  }));

  return (
    <>
      <PageTitle>Writing</PageTitle>
      <div className="mt-8">
        <Suspense fallback={<PostList posts={rows} />}>
          <WritingIndex posts={rows} />
        </Suspense>
      </div>
    </>
  );
}
