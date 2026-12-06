export const site = {
  name: "Samarendra Ghosh",
  url: "https://samarendraghosh.com",
  description:
    "Notes on AI for daily productivity, AI in tech teams, and learning AI from the ground up.",
  location: "Kolkata, India",
  email: "hello@samarendraghosh.com",
  // Leave a link empty to hide it in the footer.
  github: "",
  linkedin: "",
} as const;

export const nav = [
  { href: "/writing", label: "Writing" },
  { href: "/learn", label: "Learn" },
  { href: "/tools", label: "Tools" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
] as const;

export const tags = ["productivity", "teams", "learn"] as const;
export type Tag = (typeof tags)[number];

export const tracks = [
  {
    no: "01",
    name: "Productivity",
    blurb: "Daily AI workflows & personal automation.",
    href: "/writing?tag=productivity",
  },
  {
    no: "02",
    name: "Tech Teams",
    blurb: "AI in the SDLC, guardrails & team habits.",
    href: "/writing?tag=teams",
  },
  {
    no: "03",
    name: "Learn AI",
    blurb: "Foundations to agent harness, step by step.",
    href: "/learn",
  },
] as const;
