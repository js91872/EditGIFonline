import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";

export function pageMetadata(path: string, title: string, description: string, articleImage?: string): Metadata {
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: new URL(path, SITE_URL).href,
      siteName: SITE_NAME,
      ...(articleImage ? { type: "article", images: [{ url: articleImage, width: 960, height: 460 }] } : { type: "website" }),
    },
    twitter: articleImage
      ? { card: "summary_large_image", title, description, images: [articleImage] }
      : { card: "summary", title, description },
  };
}
