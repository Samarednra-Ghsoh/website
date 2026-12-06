import Link from "next/link";
import { nav, site } from "@/lib/site";
import { ThemeToggle } from "./theme";

export function SiteHeader() {
  return (
    <header className="border-b border-hairline">
      <div className="mx-auto flex max-w-[700px] flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-6 py-5">
        <Link href="/" className="text-base font-bold leading-[1.4]">
          {site.name}
        </Link>
        <nav
          aria-label="Main"
          className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted hover:text-fg"
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
