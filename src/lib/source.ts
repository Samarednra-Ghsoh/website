import { learn, writing } from "collections/server";

function slugOf(path: string) {
  return path.replace(/\.mdx?$/, "");
}

export const posts = writing
  .map((post) => ({ ...post, slug: slugOf(post.info.path) }))
  .sort((a, b) => b.date.localeCompare(a.date));

export type Post = (typeof posts)[number];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

// Order comes from the numbered file names (01-, 02-, ...), same as meta.json.
export const modules = learn.docs
  .map((doc) => ({ ...doc, slug: slugOf(doc.info.path) }))
  .sort((a, b) => a.slug.localeCompare(b.slug));

export type LearnModule = (typeof modules)[number];

export function getModule(slug: string) {
  const index = modules.findIndex((doc) => doc.slug === slug);
  if (index === -1) return undefined;
  return {
    doc: modules[index],
    previous: modules[index - 1],
    next: modules[index + 1],
  };
}

const longDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** `2026-11-20` -> `Nov 20, 2026` */
export function formatDate(date: string) {
  return longDate.format(new Date(`${date}T00:00:00Z`));
}
