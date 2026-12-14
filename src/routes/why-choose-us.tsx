import { createFileRoute } from "@tanstack/react-router";
import { WhyChoose } from "@/components/site/sections";

export const Route = createFileRoute("/why-choose-us")({
  head: () => ({
    meta: [
      { title: "Why Choose SOLVIX | SOLVIX FORGE SOLUTIONS" },
      { name: "description", content: "Innovation, quality, professional execution and a future-ready mindset: why businesses choose SOLVIX." },
      { property: "og:title", content: "Why Choose SOLVIX | SOLVIX FORGE SOLUTIONS" },
      { property: "og:description", content: "Innovation, quality, professional execution and a future-ready mindset: why businesses choose SOLVIX." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <WhyChoose asPage />;
}
