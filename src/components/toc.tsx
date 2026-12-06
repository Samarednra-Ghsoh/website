"use client";

import { AnchorProvider, TOCItem, type TOCItemType } from "fumadocs-core/toc";

/** Sticky desktop table of contents, plain monospace. */
export function Toc({ items }: { items: TOCItemType[] }) {
  if (items.length === 0) return null;

  return (
    <AnchorProvider toc={items} single>
      <nav aria-label="On this page" className="sticky top-10 text-sm">
        <p className="mb-3 border-b border-hairline pb-2 text-muted">
          On this page
        </p>
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.url} style={{ paddingLeft: (item.depth - 2) * 12 }}>
              <TOCItem
                href={item.url}
                className="block leading-snug text-muted hover:text-fg data-[active=true]:text-fg"
              >
                {item.title}
              </TOCItem>
            </li>
          ))}
        </ul>
      </nav>
    </AnchorProvider>
  );
}
