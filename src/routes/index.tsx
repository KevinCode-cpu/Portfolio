import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "../components/portfolio/Portfolio";
const title = "Satyam Verma | Aspiring Software & AI Engineer";
const description =
  "Computer Science and Engineering undergraduate at BIT Mesra specializing in Artificial Intelligence and Machine Learning. Explore my software engineering, full-stack, computer vision and Agentic AI projects.";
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
  component: Portfolio,
});
