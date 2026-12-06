import Link from "next/link";
import { ToolSchema } from "@/components/ToolSchema";
import { pageMetadata } from "@/lib/page-metadata";
import { GifWorkspace } from "@/components/GifWorkspace";
import { ToolGuide } from "@/components/ToolGuide";

export const metadata = pageMetadata("/crop-resize-gif/", "Crop GIF or Resize Animated GIF Online", "Crop animated GIFs with a drag box or pixel coordinates. Resize to exact dimensions and preview before saving. Processing stays in your browser.");

export default function CropResizeGifPage() {
  return (
    <>
      <ToolSchema path="/crop-resize-gif/" title="Crop GIF or Resize Animated GIF Online" description={metadata.description ?? ""} />
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Crop or resize a GIF online</h1>
        <p className="mt-1.5 text-sm text-slate-600 sm:text-base">Draw a crop box or enter exact pixel coordinates. Resize the entire animation or just the selected area. All edits happen in your browser.</p>
      </div>

      <GifWorkspace mode="resize" />

      <p className="mt-4"><Link href="/guides/how-to-crop-a-gif/" className="underline text-blue-800">Read the illustrated walkthrough</Link></p>
      <ToolGuide
      kind="crop"
        title={"Crop a GIF without stretching it"}
        paragraphs={[
  "Cropping chooses which part of the picture stays visible. Resizing changes the number of pixels in that picture. Decide on the crop first, then set the final dimensions you need. Keeping the output ratio locked preserves the shape of the selected region as you change its width or height.",
  "For a screen recording, keep the part of the interface that matters and cut out surplus background before resizing. Shrinking the entire recording can make text difficult to read, even if the final file looks sharp in the preview. Test small text at the size where it will actually appear. For pixel art or a clip with thin lines, compare the exported result with the original rather than relying on the zoomed editor preview.",
  "GIF export builds a palette for each frame. Output size depends on colours, motion and how frames compress, so smaller dimensions sometimes produce a larger file than an already optimised original. Keep the original file and use the compressor if the destination imposes a size limit. Setting the crop to the full original dimensions and changing only the output width and height gives you a resize without removing content."
]}
        faqs={[
  {
    "question": "Why does the result look stretched?",
    "answer": "Use Lock ratio or set output dimensions with the same aspect ratio as the crop."
  },
  {
    "question": "Why did resizing increase file size?",
    "answer": "A re-encoded GIF can use different frame rectangles and palette data. Compare the exact byte size and use the compressor if it needs to be smaller."
  },
  {
    "question": "Does cropping affect playback?",
    "answer": "Cropping uses the same rectangle for every frame. Frame order and timing stay in place unless you change the playback controls."
  }
]}
        links={[
  {
    "label": "Compress the cropped GIF",
    "href": "/compress-gif/"
  },
  {
    "label": "Change playback speed",
    "href": "/gif-speed-loop/"
  }
]}
      />
    </>
  );
}
