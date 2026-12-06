import { GuideVisual } from "@/components/GuideVisual";
import Link from "next/link";
import { ToolSchema } from "@/components/ToolSchema";
import { GifWorkspace } from "@/components/GifWorkspace";
import { ToolGuide } from "@/components/ToolGuide";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_NAME } from "@/lib/site";

const DESCRIPTION = "Edit GIFs online for free. Crop, resize, compress, reverse or extract frames from an animated GIF. All file processing happens in your browser.";
export const metadata = pageMetadata("/", SITE_NAME, DESCRIPTION);

const tools = [
  { kind: "compress" as const, path: "/compress-gif/", label: "Compress a GIF", text: "Set a size target and check the measured download size." },
  { kind: "crop" as const, path: "/crop-resize-gif/", label: "Crop or resize a GIF", text: "Trim unwanted edges or change an animation’s pixel dimensions." },
  { kind: "speed" as const, path: "/gif-speed-loop/", label: "Change GIF speed or looping", text: "Speed up, slow down, reverse or repeat an animation." },
  { kind: "transparent" as const, path: "/transparent-gif/", label: "Remove a GIF background", text: "Replace a solid colour with transparency." },
  { kind: "split" as const, path: "/split-gif-frames/", label: "Extract PNG frames", text: "Save one frame or download the full sequence in a ZIP." },
];

export default function HomePage() {
  return <>
    <ToolSchema path="/" title={SITE_NAME} description={DESCRIPTION} />
    <div className="mb-6">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Animated GIF editor</h1>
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
    <ToolGuide
      kind="studio"
      title="How to edit an animated GIF in your browser"
      paragraphs={[
        "Choose a GIF or try the built-in sample. Use the frame slider to inspect the animation before editing. If you need to fit a size limit, crop the animation first, then choose how many colours or frames to keep.",
        "Use Download Edited GIF to save a separate copy. Compare the exported result with the source file, especially when you have reduced colours or removed frames. The editor decodes, previews and exports GIF files on your device.",
      ]}
      faqs={[
        { question: "Are my GIFs uploaded to a server?", answer: "No. Selecting a file gives this browser tab access to it for editing. The GIF contents and export stay on your device." },
        { question: "Does the editor add a watermark?", answer: "No. You can download edits without a watermark. The editor accepts GIFs up to 32 MiB and 500 frames, subject to a decoded pixel limit." },
        { question: "Can I convert an animated GIF to PNG?", answer: "Use the frame extractor to download individual PNG stills or all frames in a ZIP. The PNGs do not carry the animation timing." },
      ]}
    />
  </>;
}
