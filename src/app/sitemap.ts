import { SITE_URL } from "@/lib/site";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const routes = [
    "",
    "/compress-gif",
    "/crop-resize-gif",
    "/gif-speed-loop",
    "/transparent-gif",
    "/split-gif-frames",
    "/about",
    "/privacy",
    "/contact",
    "/terms",
    "/cookies",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}/`,
  }));
}
