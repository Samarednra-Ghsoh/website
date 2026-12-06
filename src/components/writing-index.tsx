"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { tags, type Tag } from "@/lib/site";
import { PostList } from "./primitives";

type Row = { slug: string; date: string; title: string; tags: Tag[] };

function isTag(value: string | null): value is Tag {
  return tags.includes(value as Tag);
}

/** Inline `[All] [productivity] [teams] [learn]` filters above the list. */
export function WritingIndex({ posts }: { posts: Row[] }) {
  const param = useSearchParams().get("tag");
  const [active, setActive] = useState<Tag | null>(isTag(param) ? param : null);

  const select = (tag: Tag | null) => {
    setActive(tag);
    window.history.replaceState(null, "", tag ? `/writing?tag=${tag}` : "/writing");
  };

  const visible = active
    ? posts.filter((post) => post.tags.includes(active))
    : posts;

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-x-3 gap-y-1 text-sm">
        {[null, ...tags].map((tag) => (
          <button
            key={tag ?? "all"}
            type="button"
            aria-pressed={active === tag}
            onClick={() => select(tag)}
            className={`cursor-pointer ${
              active === tag ? "font-bold text-fg" : "text-muted hover:text-fg"
            }`}
          >
            [{tag ?? "All"}]
          </button>
        ))}
      </div>
      {visible.length > 0 ? (
        <PostList posts={visible} />
      ) : (
        <p className="text-muted">Nothing here yet.</p>
      )}
    </>
  );
}
