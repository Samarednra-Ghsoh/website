import Link from "next/link";
import { Divider, PostList, SectionTitle } from "@/components/primitives";
import { Bio, greeting } from "@/lib/profile";
import { tracks } from "@/lib/site";
import { posts } from "@/lib/source";

export default function HomePage() {
  return (
    <>
      <section className="space-y-5">
        <h1 className="text-[28px] font-bold leading-tight tracking-[-0.02em]">
          {greeting}
        </h1>
        <Bio />
      </section>

      <Divider />

      <section>
        <SectionTitle>What I Share Here</SectionTitle>
        <ul className="space-y-3 sm:space-y-2">
          {tracks.map((track) => (
            <li key={track.no}>
              <Link
                href={track.href}
                className="group flex flex-col gap-x-3 sm:flex-row sm:items-baseline"
              >
                <span className="shrink-0 sm:w-[11.5rem]">
                  <span className="text-muted">{track.no} /</span> {track.name}
                </span>
                <span className="hidden shrink-0 text-muted sm:inline">{"->"}</span>
                <span className="text-muted group-hover:text-fg">
                  {track.blurb}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Divider />

      <section>
        <SectionTitle>Latest Writing</SectionTitle>
        <PostList posts={posts.slice(0, 5)} />
      </section>
    </>
  );
}
