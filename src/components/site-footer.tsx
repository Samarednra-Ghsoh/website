import { site } from "@/lib/site";

export function SiteFooter() {
  const links = [
    { label: "GitHub", href: site.github },
    { label: "LinkedIn", href: site.linkedin },
    { label: "RSS", href: "/rss.xml" },
    { label: site.email, href: `mailto:${site.email}` },
  ].filter((link) => link.href);

  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-[700px] flex-wrap justify-between gap-x-6 gap-y-2 px-6 py-6 text-sm text-muted">
        <p>
          © 2026 {site.name} — {site.location}
        </p>
        <p className="flex flex-wrap gap-x-2">
          {links.map((link, index) => (
            <span key={link.label} className="flex gap-x-2">
              {index > 0 && <span aria-hidden>·</span>}
              <a href={link.href} className="hover:text-fg">
                {link.label}
              </a>
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
