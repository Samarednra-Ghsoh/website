import type { Metadata } from "next";
import { BackLink, PageTitle } from "@/components/primitives";

export const metadata: Metadata = { title: "Not Found" };

export default function NotFound() {
  return (
    <>
      <PageTitle>404</PageTitle>
      <p className="my-5 text-muted">This page does not exist.</p>
      <BackLink href="/">Back home</BackLink>
    </>
  );
}
