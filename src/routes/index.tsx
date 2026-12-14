import { createFileRoute } from "@tanstack/react-router";
import {
  About,
  Contact,
  Hero,
  Projects,
  Services,
  WhyChoose,
} from "@/components/site/sections";

const title = "SOLVIX FORGE SOLUTIONS | Forging Innovation. Building the Future.";
const description =
  "Empowering businesses with innovative solutions, modern technology, and reliable expertise.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
      <Contact />
    </>
  );
}
