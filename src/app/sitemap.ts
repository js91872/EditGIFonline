import { guides } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const routes = [
    "",
    "/add-text-to-gif",
    "/trim-gif",
    "/remove-gif-frames",
    "/rotate-gif",
    "/compress-gif",
    "/crop-resize-gif",
    "/gif-speed-loop",
    "/transparent-gif",
    "/split-gif-frames",
    "/about",
    "/privacy",
    "/contact",
    "/terms",
    "/guides",
    ...guides.map(guide => "/guides/" + guide.slug),
    "/cookies",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}/`,
  }));
}

