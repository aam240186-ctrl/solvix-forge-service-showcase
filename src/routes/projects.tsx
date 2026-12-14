import { createFileRoute } from "@tanstack/react-router";
import { Projects } from "@/components/site/sections";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects | SOLVIX FORGE SOLUTIONS" },
      { name: "description", content: "A showcase of work and case studies from SOLVIX FORGE SOLUTIONS." },
      { property: "og:title", content: "Projects | SOLVIX FORGE SOLUTIONS" },
      { property: "og:description", content: "A showcase of work and case studies from SOLVIX FORGE SOLUTIONS." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <Projects asPage />;
}
