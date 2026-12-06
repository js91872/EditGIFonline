import Link from "next/link";
import { ToolSchema } from "@/components/ToolSchema";
import { pageMetadata } from "@/lib/page-metadata";
import { GifWorkspace } from "@/components/GifWorkspace";
import { ToolGuide } from "@/components/ToolGuide";

export const metadata = pageMetadata("/transparent-gif/", "GIF Background Remover", "Make a solid GIF background transparent. Choose a colour, adjust tolerance and inspect the animation. Your GIF is processed in your browser.");

export default function TransparentGifPage() {
  return (
    <>
      <ToolSchema path="/transparent-gif/" title="GIF Background Remover" description={metadata.description ?? ""} />
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Remove a GIF background</h1>
        <p className="mt-1.5 text-sm text-slate-600 sm:text-base">Pick a solid background colour and adjust tolerance to make it transparent across every frame. The GIF background remover runs on your device.</p>
      </div>

      <GifWorkspace mode="transparent" />

      <p className="mt-4"><Link href="/guides/how-to-make-a-gif-transparent/" className="underline text-blue-800">Read the illustrated walkthrough</Link></p>
      <ToolGuide
      kind="transparent"
        title={"Remove a solid colour across every frame"}
        paragraphs={[
  "Start with an animation whose subject sits on a flat background, such as a logo on white or a sticker on green. Turn on colour removal, pick a colour close to the background and set a low tolerance. Check a frame with the subject near the edge and a second frame where it moves.",
  "Increase tolerance to catch small variations in the background colour. The same test applies to the whole picture. If the logo contains the same colour as the background, those pixels can disappear too. When parts of the subject become transparent, lower the tolerance and pick a more representative background colour. A single colour setting works best with flat artwork and even lighting.",
  "GIF stores full transparency or opacity for a pixel. Antialiased edges on the original may have been blended with the old background colour before editing. These partly blended pixels can produce a halo after removal. Review the export against both light and dark backgrounds when preparing a sticker for a chat app with multiple themes. A cleaner source file with transparent artwork usually gives better edges than an image flattened onto a coloured layer.",
  "Animated GIFs can store only the portion that changed between frames. The editor builds a complete frame before it applies colour removal. This keeps the operation consistent across the animation. After exporting, watch several loops to make sure early frames affected by disposal or shared palette entries still look the way you expect. Crop after choosing the background colour if you also need to remove empty margins."
]}
        faqs={[
  {
    "question": "Will it remove a photographic background?",
    "answer": "It removes pixels near one selected colour. Busy scenes, shadows and hair need a more precise masking workflow."
  },
  {
    "question": "Why do the edges look jagged?",
    "answer": "GIF transparency is binary. Fine edges can look rough at small sizes, especially when pixels originally blended into a matte background."
  },
  {
    "question": "Can I keep transparency when extracting a still?",
    "answer": "Yes. Open the resulting GIF in the frame splitter and save the chosen frame as PNG."
  }
]}
        links={[
  {
    "label": "Crop or resize a sticker",
    "href": "/crop-resize-gif/"
  },
  {
    "label": "Extract a transparent PNG",
    "href": "/split-gif-frames/"
  }
]}
      />
    </>
  );
}
