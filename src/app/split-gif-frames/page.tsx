import Link from "next/link";
import { ToolSchema } from "@/components/ToolSchema";
import { pageMetadata } from "@/lib/page-metadata";
import { GifWorkspace } from "@/components/GifWorkspace";
import { ToolGuide } from "@/components/ToolGuide";

export const metadata = pageMetadata("/split-gif-frames/", "Extract Frames from GIF Online", "Extract frames from an animated GIF: save one image as a PNG or get every frame in a ZIP. Process your GIF privately in your browser.");

export default function SplitGifFramesPage() {
  return (
    <>
      <ToolSchema path="/split-gif-frames/" title="Extract Frames from GIF Online" description={metadata.description ?? ""} />
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Extract frames from a GIF</h1>
        <p className="mt-1.5 text-sm text-slate-600 sm:text-base">Get frames from an animated GIF as PNG images. Save one frame or download every frame in a ZIP, all in your browser.</p>
      </div>

      <GifWorkspace mode="split" />

      <p className="mt-4"><Link href="/guides/how-to-split-a-gif-into-frames/" className="underline text-blue-800">Read the illustrated walkthrough</Link></p>
      <ToolGuide
      kind="split"
        title={"Get one image or all frames from a GIF"}
        paragraphs={[
  "Open a GIF and pause the preview. Move the timeline until the desired frame is on screen. The numbered PNG buttons extract individual frames. For a full sequence, select Download all as ZIP. The archive uses zero-padded filenames, so sorting by filename keeps the animation in playback order.",
  "Some animations save a complete image only at the start and store smaller changed regions later. The GIF decoder draws those updates over the existing canvas and applies frame disposal before moving to the next frame. Consequently, each downloaded PNG is a complete still of the image displayed at that point, including any transparent pixels. This is useful for tutorial screenshots, reviewing a sticker frame by frame or inspecting an animation for flicker.",
  "If you only need one image, choose the sharpest frame before downloading. Adjacent frames can look almost identical in motion, but a fast transition can expose a partially covered label or an awkward overlap. Remember that animation timing does not follow the PNGs. If you reassemble them in another editor, keep the original GIF as a reference for variable delays or holds.",
  "A ZIP of full-size PNGs can exceed the original GIF size by a large margin. GIF can reuse unchanged parts of the previous frame, while each PNG in the archive contains a full image. For large animations, download individual frames or prepare a smaller GIF before extracting the whole sequence. If a background needs cleaning up, remove that colour in the transparency tool first, then open the edited GIF here."
]}
        faqs={[
  {
    "question": "How do I extract one image from a GIF?",
    "answer": "Pause the preview, find the image with the frame slider and use its numbered PNG button. You do not need to download the full archive."
  },
  {
    "question": "Will PNGs keep the GIF's original timings?",
    "answer": "PNG stills contain pixels and transparency. Timing remains in the source GIF."
  },
  {
    "question": "Why is the ZIP larger than the GIF?",
    "answer": "The ZIP stores separate full images, while the GIF may store smaller changed rectangles across frames."
  }
]}
        links={[
  {
    "label": "Resize before extracting",
    "href": "/crop-resize-gif/"
  },
  {
    "label": "Remove a flat background",
    "href": "/transparent-gif/"
  }
]}
      />
    </>
  );
}
