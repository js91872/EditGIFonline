import { GuideVisual } from "@/components/GuideVisual";
import Link from "next/link";
import { ToolSchema } from "@/components/ToolSchema";
import { GifWorkspace } from "@/components/GifWorkspace";
import { ToolGuide } from "@/components/ToolGuide";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_NAME } from "@/lib/site";

const DESCRIPTION =
  "Edit GIFs online for free. Trim, crop, resize, add text or compress an animated GIF in your browser. No signup, server upload or watermark.";
export const metadata = pageMetadata(
  "/",
  "Edit GIF Online Free – Crop, Resize, Trim & Add Text",
  DESCRIPTION,
);

const tools = [
  {
    kind: "compress" as const,
    path: "/compress-gif/",
    label: "Compress a GIF",
    text: "Set a size target and check the measured download size.",
  },
  {
    kind: "crop" as const,
    path: "/crop-resize-gif/",
    label: "Crop or resize a GIF",
    text: "Trim unwanted edges or change an animation’s pixel dimensions.",
  },
  {
    kind: "speed" as const,
    path: "/gif-speed-loop/",
    label: "Change GIF speed or looping",
    text: "Speed up, slow down, reverse or repeat an animation.",
  },
  {
    kind: "transparent" as const,
    path: "/transparent-gif/",
    label: "Remove a GIF background",
    text: "Replace a solid colour with transparency.",
  },
  {
    kind: "split" as const,
    path: "/split-gif-frames/",
    label: "Extract frames from a GIF",
    text: "Save one PNG image or get every frame in a ZIP.",
  },
];

export default function HomePage() {
  return (
    <>
      <ToolSchema path="/" title={SITE_NAME} description={DESCRIPTION} />
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Edit GIF Online
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
          Crop, trim, caption and resize animated GIFs in your browser. Free,
          with no signup, uploads or watermark.
        </p>
      </div>
      <GifWorkspace mode="all" />
      <section
        className="tool-catalogue mt-8"
        aria-labelledby="gif-tools-heading"
      >
        <h2 id="gif-tools-heading" className="mb-3 text-xl font-bold">
          GIF editing tools
        </h2>
        <div className="mb-5 grid gap-4 sm:grid-cols-2">
          <article className="rounded-xl border border-blue-100 bg-white p-4">
            <Link href="/add-text-to-gif/" className="font-bold text-blue-800">
              Add Text to a GIF →
            </Link>
            <img
              src="/guides/text-example.webp"
              loading="lazy"
              width="960"
              height="460"
              alt="A single caption sits above the hills on the right."
              className="my-3 rounded-lg"
            />
            <p className="text-sm">
              Try a white caption with a dark outline on the Sunrise sample.
              Move it below the sun, then check it at the size your reader will
              see.
            </p>
            <Link
              href="/guides/how-to-caption-a-gif/"
              className="mt-2 block text-sm text-blue-800 underline"
            >
              How to Keep GIF Captions Readable on a Moving Background
            </Link>
          </article>
          <article className="rounded-xl border border-blue-100 bg-white p-4">
            <Link href="/trim-gif/" className="font-bold text-blue-800">
              Trim a GIF Online →
            </Link>
            <img
              src="/guides/trim-example.webp"
              loading="lazy"
              width="960"
              height="460"
              alt="A strip of six frames with the outer two marked for trimming."
              className="my-3 rounded-lg"
            />
            <p className="text-sm">
              Keep frames 4 through 15 of the sample. The original 1.08 seconds
              become 0.72 seconds at normal speed. Watch the jump from frame 15
              back to frame 4.
            </p>
            <Link
              href="/guides/how-to-trim-a-gif/"
              className="mt-2 block text-sm text-blue-800 underline"
            >
              How to Trim a GIF and Find a Clean Loop Point
            </Link>
          </article>
          <article className="rounded-xl border border-blue-100 bg-white p-4">
            <Link
              href="/remove-gif-frames/"
              className="font-bold text-blue-800"
            >
              Remove Frames from a GIF →
            </Link>
            <img
              src="/guides/frames-example.webp"
              loading="lazy"
              width="960"
              height="460"
              alt="Removing the bright third frame leaves the motion on either side intact."
              className="my-3 rounded-lg"
            />
            <p className="text-sm">
              Skip frame 9 of the 18-frame sample. At normal speed this removes
              60 milliseconds. Watch the join between frames 8 and 10 before
              saving.
            </p>
            <Link
              href="/guides/how-to-delete-gif-frames/"
              className="mt-2 block text-sm text-blue-800 underline"
            >
              How to Remove a Flash or Duplicate Frame from a GIF
            </Link>
          </article>
          <article className="rounded-xl border border-blue-100 bg-white p-4">
            <Link href="/rotate-gif/" className="font-bold text-blue-800">
              Rotate or Flip a GIF →
            </Link>
            <img
              src="/guides/rotate-example.webp"
              loading="lazy"
              width="960"
              height="460"
              alt="The same landscape before and after a clockwise quarter turn."
              className="my-3 rounded-lg"
            />
            <p className="text-sm">
              Turn the 360 × 220 sample by 90°. The canvas becomes 220 × 360.
              Compare the corners to make sure the full picture survives.
            </p>
            <Link
              href="/guides/how-to-rotate-a-gif/"
              className="mt-2 block text-sm text-blue-800 underline"
            >
              How to Rotate a Sideways GIF Without Stretching It
            </Link>
          </article>
        </div>
        <ul className="tool-card-grid">
          {tools.map((tool) => (
            <li key={tool.path}>
              <Link href={tool.path} className="tool-glass-card">
                <GuideVisual kind={tool.kind} compact />
                <strong className="block text-blue-800">{tool.label}</strong>
                <span className="mt-1 block text-sm text-slate-600">
                  {tool.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-4">
        <Link href="/guides/" className="underline text-blue-800">
          Browse illustrated GIF editing guides
        </Link>
      </p>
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
          {
            question: "Are my GIFs uploaded to a server?",
            answer:
              "No. Selecting a file gives this browser tab access to it for editing. The GIF contents and export stay on your device.",
          },
          {
            question: "Does the editor add a watermark?",
            answer:
              "No. You can download edits without a watermark. The editor accepts GIFs up to 32 MiB and 500 frames, subject to a decoded pixel limit.",
          },
          {
            question: "Can I convert an animated GIF to PNG?",
            answer:
              "Use the frame extractor to download individual PNG stills or all frames in a ZIP. The PNGs do not carry the animation timing.",
          },
        ]}
      />
    </>
  );
}
