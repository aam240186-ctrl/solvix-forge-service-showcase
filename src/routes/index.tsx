import { createFileRoute } from "@tanstack/react-router";
import {
  About,
  Contact,
  FaqSection,
  Hero,
  Projects,
  Services,
  WhyChoose,
} from "@/components/site/sections";

const title = "SOLVIX FORGE SOLUTIONS | Forging Innovation. Building the Future.";
const description =
  "Empowering businesses with innovative solutions, modern technology, and reliable expertise.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: "/favicon.png" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/favicon.png" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <WhyChoose />
      <Projects />
      <FaqSection />
      <Contact />
    </>
  );
}
