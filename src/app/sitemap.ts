import type { MetadataRoute } from "next";
import { nav, site } from "@/lib/site";
import { modules, posts } from "@/lib/source";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    ...nav.map((item) => ({ url: `${site.url}${item.href}` })),
    ...posts.map((post) => ({
      url: `${site.url}/writing/${post.slug}`,
      lastModified: post.date,
    })),
    ...modules.map((doc) => ({ url: `${site.url}/learn/${doc.slug}` })),
  ];
}
