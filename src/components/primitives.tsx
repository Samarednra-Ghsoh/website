import Link from "next/link";
import type { ReactNode } from "react";
import type { Post } from "@/lib/source";

/** Literal monospace `---` section divider. */
export function Divider() {
  return (
    <div role="separator" className="my-10 select-none text-muted">
      ---
    </div>
  );
}

/** Plain bracketed tag, e.g. `[learn]`. */
export function Tag({ children }: { children: ReactNode }) {
  return <span className="text-muted">[{children}]</span>;
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-sm text-muted hover:text-fg">
      {"<-"} {children}
    </Link>
  );
}

export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="text-[28px] font-bold leading-tight tracking-[-0.02em] sm:text-[30px]">
      {children}
    </h1>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-4 text-lg font-bold leading-[1.35]">{children}</h2>;
}

/** Inline text link with the hairline underline. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const className = "underline decoration-1 underline-offset-4 hover:text-muted";
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

/** Borderless `date   title   [tag]` rows. */
export function PostList({ posts }: { posts: Pick<Post, "slug" | "date" | "title" | "tags">[] }) {
  return (
    <ul className="space-y-3 sm:space-y-2">
      {posts.map((post) => (
        <li
          key={post.slug}
          className="flex flex-col gap-x-5 sm:flex-row sm:items-baseline"
        >
          <time dateTime={post.date} className="shrink-0 text-sm text-muted">
            {post.date}
          </time>
          <Link
            href={`/writing/${post.slug}`}
            className="flex-1 hover:underline hover:decoration-1 hover:underline-offset-4"
          >
            {post.title}
          </Link>
          <span className="shrink-0 text-sm">
            {post.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}
