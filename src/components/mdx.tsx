import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";
import { TextLink } from "./primitives";

function Pre({
  children,
  className,
  ...props
}: ComponentProps<"pre"> & { "data-language"?: string }) {
  const language = props["data-language"];

  return (
    <figure className="relative my-6 rounded-md border border-code-border bg-code-bg text-code-fg">
      {language && (
        <figcaption className="absolute right-3 top-2 select-none text-xs text-[#888888]">
          {language}
        </figcaption>
      )}
      <pre
        {...props}
        // Drop Shiki's inline theme colors; the container owns the chrome.
        style={undefined}
        tabIndex={0}
        className={`overflow-x-auto px-4 pb-4 pt-8 text-[13.5px] leading-[1.6] ${className ?? ""}`}
      >
        {children}
      </pre>
    </figure>
  );
}

/** The only MDX component map on the site. No Fumadocs UI. */
export const mdxComponents: MDXComponents = {
  h1: (props) => (
    <h1 className="mb-4 mt-10 text-[28px] font-bold leading-tight tracking-[-0.02em]" {...props} />
  ),
  h2: (props) => (
    <h2 className="mb-3 mt-10 scroll-mt-8 text-lg font-bold leading-[1.35]" {...props} />
  ),
  h3: (props) => (
    <h3 className="mb-2 mt-8 scroll-mt-8 font-bold leading-[1.4]" {...props} />
  ),
  p: (props) => <p className="my-5" {...props} />,
  a: ({ href = "#", children }) => <TextLink href={href}>{children}</TextLink>,
  ul: (props) => <ul className="my-5 list-['-_'] space-y-1 pl-5" {...props} />,
  ol: (props) => <ol className="my-5 list-decimal space-y-1 pl-6" {...props} />,
  blockquote: (props) => (
    <blockquote className="my-6 border-l border-hairline pl-4 text-muted" {...props} />
  ),
  hr: () => (
    <div role="separator" className="my-10 select-none text-muted">
      ---
    </div>
  ),
  pre: Pre,
  code: (props) => <code className="text-[0.92em]" {...props} />,
  table: (props) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th className="border-b border-hairline py-2 pr-4 font-bold" {...props} />
  ),
  td: (props) => (
    <td className="border-b border-hairline py-2 pr-4 align-top" {...props} />
  ),
};
