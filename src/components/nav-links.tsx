"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";

/** Header links. The current section reads in the primary text color. */
export function NavLinks() {
  const pathname = usePathname();

  return nav.map((item) => {
    const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={active ? "text-fg" : "text-muted hover:text-fg"}
      >
        {item.label}
      </Link>
    );
  });
}
