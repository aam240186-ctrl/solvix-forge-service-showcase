import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/sections";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | SOLVIX FORGE SOLUTIONS" },
      { name: "description", content: "Who we are: the vision, mission and values behind SOLVIX FORGE SOLUTIONS." },
      { property: "og:title", content: "About Us | SOLVIX FORGE SOLUTIONS" },
      { property: "og:description", content: "Who we are: the vision, mission and values behind SOLVIX FORGE SOLUTIONS." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <About asPage />;
}
