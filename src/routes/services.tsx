import { createFileRoute } from "@tanstack/react-router";
import { Services } from "@/components/site/sections";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | SOLVIX FORGE SOLUTIONS" },
      { name: "description", content: "Professional technical services from SOLVIX FORGE SOLUTIONS, shaped around your business." },
      { property: "og:title", content: "Services | SOLVIX FORGE SOLUTIONS" },
      { property: "og:description", content: "Professional technical services from SOLVIX FORGE SOLUTIONS, shaped around your business." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <Services asPage />;
}
