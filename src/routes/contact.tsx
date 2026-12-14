import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/sections";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | SOLVIX FORGE SOLUTIONS" },
      { name: "description", content: "Get in touch with SOLVIX FORGE SOLUTIONS about your technical requirements." },
      { property: "og:title", content: "Contact | SOLVIX FORGE SOLUTIONS" },
      { property: "og:description", content: "Get in touch with SOLVIX FORGE SOLUTIONS about your technical requirements." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <Contact asPage />;
}
