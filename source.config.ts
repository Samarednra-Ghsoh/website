import { defineCollections, defineConfig, defineDocs } from "fumadocs-mdx/config";
import { pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";

const contentTag = z.enum(["productivity", "teams", "learn"]);

export const writing = defineCollections({
  type: "doc",
  dir: "content/writing",
  schema: z.object({
    title: z.string(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD"),
    description: z.string(),
    tags: z.array(contentTag).min(1),
  }),
});

export const learn = defineDocs({
  dir: "content/learn",
  docs: {
    schema: pageSchema.extend({
      description: z.string(),
    }),
  },
});

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      themes: {
        light: "github-dark",
        dark: "github-dark",
      },
      // No Fumadocs language icons; the label is plain text.
      icon: false,
      // Expose the language so the custom <pre> can print its label.
      transformers: [
        {
          name: "data-language",
          pre(node) {
            node.properties["data-language"] = this.options.lang;
          },
        },
      ],
    },
  },
});
