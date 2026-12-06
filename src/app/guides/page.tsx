import Link from "next/link";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/guides/", "Animated GIF Editing Guides", "Illustrated tutorials for cropping, resizing, compressing, looping and extracting frames from animated GIFs.");

export default function GuidesPage() {
  return <div className="guide-index">
    <h1>Animated GIF editing guides</h1>
    <p>Follow worked examples for common GIF edits. Open the related tool to try the steps in your browser.</p>
    <ul className="guide-index-grid">
      {guides.map(guide=><li key={guide.slug}>
        <Link href={`/guides/${guide.slug}/`}>
          <img src={`/guides/${guide.art}-example.webp`} alt="" width={960} height={460} loading="lazy" />
          <h2>{guide.title}</h2><p>{guide.description}</p>
        </Link>
      </li>)}
    </ul>
  </div>;
}
