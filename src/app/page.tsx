import { GuideVisual } from "@/components/GuideVisual";
import Link from "next/link";
import { ToolSchema } from "@/components/ToolSchema";
import { GifWorkspace } from "@/components/GifWorkspace";
import { ToolGuide } from "@/components/ToolGuide";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_NAME } from "@/lib/site";

const DESCRIPTION = "Edit GIFs online for free. Crop, resize, compress, reverse or extract frames from an animated GIF. All file processing happens in your browser.";
export const metadata = pageMetadata("/", "Free Online GIF Editor – Edit GIF Online", DESCRIPTION);

const tools = [
  { kind: "compress" as const, path: "/compress-gif/", label: "Compress a GIF", text: "Set a size target and check the measured download size." },
  { kind: "crop" as const, path: "/crop-resize-gif/", label: "Crop or resize a GIF", text: "Trim unwanted edges or change an animation’s pixel dimensions." },
  { kind: "speed" as const, path: "/gif-speed-loop/", label: "Change GIF speed or looping", text: "Speed up, slow down, reverse or repeat an animation." },
  { kind: "transparent" as const, path: "/transparent-gif/", label: "Remove a GIF background", text: "Replace a solid colour with transparency." },
  { kind: "split" as const, path: "/split-gif-frames/", label: "Extract frames from a GIF", text: "Save one PNG image or get every frame in a ZIP." },
];

export default function HomePage() {
  return <>
    <ToolSchema path="/" title={SITE_NAME} description={DESCRIPTION} />
    <div className="mb-6">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Edit animated GIFs online</h1>
      <p className="mt-1.5 text-sm text-slate-600 sm:text-base">Crop, resize, compress or change GIF playback on your device. No file uploads.</p>
    </div>
    <GifWorkspace mode="all" />
    <section className="tool-catalogue mt-8" aria-labelledby="gif-tools-heading">
      <h2 id="gif-tools-heading" className="mb-3 text-xl font-bold">GIF editing tools</h2>
      <ul className="tool-card-grid">
        {tools.map(tool => <li key={tool.path}>
          <Link href={tool.path} className="tool-glass-card">
            <GuideVisual kind={tool.kind} compact />
            <strong className="block text-blue-800">{tool.label}</strong>
            <span className="mt-1 block text-sm text-slate-600">{tool.text}</span>
          </Link>
        </li>)}
      </ul>
    </section>
    <p className="mt-4"><Link href="/guides/" className="underline text-blue-800">Browse illustrated GIF editing guides</Link></p>
    <ToolGuide
      kind="studio"
      title="How to edit an animated GIF in your browser"
      paragraphs={[
        "Choose a GIF or try the built-in sample. Use the frame slider to inspect the animation before editing. If you need to fit a size limit, crop the animation first, then choose how many colours or frames to keep.",
        "Use Download Edited GIF to save a separate copy. Compare the exported result with the source file, especially when you have reduced colours or removed frames. The editor decodes, previews and exports GIF files on your device.",
        "For an avatar or reaction GIF, crop to a square before resizing. For example, a centred square crop from a 640 × 360 animation starts 140 pixels from the left and measures 360 × 360. Resize it to 128 × 128 if your destination needs a small icon.",
        "To make a GIF smaller for a message or email, begin with the compressor and enter the actual attachment limit. Reducing colours can affect gradients, while dropping frames can affect smoothness. Compare the measured export size and the playback before sharing.",
        "To reverse an animation or make a continuous loop, use the speed and loop controls. For a solid-colour background, try colour removal with a low tolerance; pixels of the same colour within the subject can also become transparent.",
        "For a document or presentation that only needs a still picture, extract a PNG frame rather than re-encoding the entire GIF. Keep the original animation if you will need its timing later.",
      ]}
      faqs={[
        { question: "Are my GIFs uploaded to a server?", answer: "No. Selecting a file gives this browser tab access to it for editing. The GIF contents and export stay on your device." },
        { question: "Does the editor add a watermark?", answer: "No. You can download edits without a watermark. The editor accepts GIFs up to 32 MiB and 500 frames, subject to a decoded pixel limit." },
        { question: "Can I convert an animated GIF to PNG?", answer: "Use the frame extractor to download individual PNG stills or all frames in a ZIP. The PNGs do not carry the animation timing." },
      ]}
    />
  </>;
}
