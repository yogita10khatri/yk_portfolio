import { createFileRoute } from "@tanstack/react-router";
import PortfolioPage from "@/components/portfolio/PortfolioPage";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Yogita Khatri | Software Developer & Backend Engineer" },
      {
        name: "description",
        content:
          "Meet Yogita Khatri, a software developer and backend engineer building thoughtful web experiences, REST APIs, and microservices.",
      },
      { property: "og:title", content: "Yogita Khatri | Software Developer" },
      {
        property: "og:description",
        content: "Software developer, backend engineer, and educator based in Jodhpur, Rajasthan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});
