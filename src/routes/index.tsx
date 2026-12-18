import { createFileRoute } from "@tanstack/react-router";
import { SITE_LOGO_URL } from "@/lib/site-content/branding";

/** Home page — rendered from the database copy of the original markup. */
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dr. Pedro Miguel, DMD | General Dentist in South Florida" },
      { name: "description", content: "General dentist in South Florida: dental implants, All-on-X full-arch restoration, smile design, crowns, bridges and family dentistry." },
      { property: "og:title", content: "Dr. Pedro Miguel, DMD | General Dentist in South Florida" },
      { property: "og:description", content: "General dentist in South Florida: dental implants, All-on-X full-arch restoration, smile design, crowns, bridges and family dentistry." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        href: SITE_LOGO_URL,
        fetchPriority: "high",
      },
    ],
  }),
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { renderSitePage } = await import("@/lib/site-content/render.server");
        return renderSitePage(request, "index");
      },
    },
  },
});
