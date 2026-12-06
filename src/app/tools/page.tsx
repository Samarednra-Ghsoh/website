import type { Metadata } from "next";
import { Divider, PageTitle, SectionTitle } from "@/components/primitives";
import tools from "../../../content/tools/tools.json";

export const metadata: Metadata = {
  title: "Tools & Stack",
  description: "The tools I use, and what I think of each one.",
};

export default function ToolsPage() {
  return (
    <>
      <PageTitle>Tools &amp; Stack</PageTitle>
      <p className="mt-5 text-muted">
        What I reach for, and what I think of each one.
      </p>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="text-sm text-muted">
              <th className="border-b border-hairline py-2 pr-5 font-normal">Tool</th>
              <th className="border-b border-hairline py-2 pr-5 font-normal">Category</th>
              <th className="border-b border-hairline py-2 font-normal">My Take</th>
            </tr>
          </thead>
          <tbody>
            {tools.map((tool) => (
              <tr key={tool.name} className="align-top">
                <td className="whitespace-nowrap border-b border-hairline py-3 pr-5 font-bold">
                  {tool.name}
                </td>
                <td className="whitespace-nowrap border-b border-hairline py-3 pr-5 text-sm text-muted">
                  {tool.category}
                </td>
                <td className="min-w-[16rem] border-b border-hairline py-3">
                  {tool.take}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Divider />

      <section id="uses">
        <SectionTitle>/uses</SectionTitle>
        <dl className="space-y-1">
          {tools.map((tool) => (
            <div key={tool.name} className="flex gap-x-4">
              <dt className="w-32 shrink-0 text-muted">{tool.category.toLowerCase()}</dt>
              <dd>{tool.name}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
