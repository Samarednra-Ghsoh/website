import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/primitives";
import { modules } from "@/lib/source";

export const metadata: Metadata = {
  title: "Learn",
  description: "Four modules, in order: from how a model reads to a working agent harness.",
};

export default function LearnPage() {
  return (
    <>
      <PageTitle>Learn</PageTitle>
      <p className="mt-5 text-muted">
        Four modules, in order. Each one assumes the one before it.
      </p>

      <ol className="mt-10 space-y-7">
        {modules.map((doc) => (
          <li key={doc.slug}>
            <Link href={`/learn/${doc.slug}`} className="group block">
              <span className="font-bold group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                {doc.title}
              </span>
              <span className="text-muted"> {"->"}</span>
              <span className="mt-1 block text-muted">{doc.description}</span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
