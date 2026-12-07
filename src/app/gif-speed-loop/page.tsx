import Link from "next/link";
import { ToolSchema } from "@/components/ToolSchema";
import { pageMetadata } from "@/lib/page-metadata";
import { GifWorkspace } from "@/components/GifWorkspace";
import { ToolGuide } from "@/components/ToolGuide";

export const metadata = pageMetadata("/gif-speed-loop/", "Change GIF Speed, Reverse or Loop a GIF", "Speed up or slow down an animated GIF, play it in reverse, make a boomerang or set the repeat count. All editing happens in your browser.");

export default function GifSpeedLoopPage() {
  return (
    <>
      <ToolSchema path="/gif-speed-loop/" title="Change GIF Speed, Reverse or Loop a GIF" description={metadata.description ?? ""} />
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Change GIF speed, direction or looping</h1>
        <p className="mt-1.5 text-sm text-slate-600 sm:text-base">Change playback speed, reverse a GIF online for free, make a boomerang or set its loop count. Your animation stays on your device.</p>
      </div>

      <GifWorkspace mode="speed" />

      <p className="mt-4"><Link href="/guides/how-to-speed-up-a-gif/" className="underline text-blue-800">Read the speed guide</Link> or <Link href="/guides/how-to-reverse-a-gif/" className="underline text-blue-800">learn how to reverse a GIF</Link>.</p>
      <ToolGuide
      kind="speed"
        title={"Speed, direction and GIF loops"}
        paragraphs={[
  "An animated GIF stores a delay for each frame. A clip can contain fast movement followed by a long hold on the last frame. A speed multiplier scales those delays instead of trying to turn the animation into a fixed number of frames per second. Setting 2× halves the intended delays; setting 0.5× doubles them.",
  "Use Reverse to play the sequence in the opposite direction. Boomerang takes the forward sequence and plays the middle frames back in reverse, avoiding the extra pause that happens when both ends repeat. If the first and last image differ strongly, this often gives a gentler transition back to the beginning. Scrub through the turn before exporting so you can catch a sudden movement at either end.",
  "GIF timing is expressed in hundredths of a second. Edit GIF Online clamps edited delays to 20 ms at the lower end, and individual browsers or messaging apps can clamp or reinterpret short delays too. For a clip that must look consistent in a presentation, try a less aggressive setting and open the exported file in the final viewer before sharing it.",
  "Use −1 to omit loop metadata for play-once behaviour, 0 for infinite repetition, and a positive number for extra repetitions after the first pass. Some image viewers apply their own playback rules. If you are preparing an instruction step, use frame extraction to save the final state separately. A static PNG can keep the final state visible in a document that does not support animation."
]}
        faqs={[
  {
    "question": "What is the difference between reverse and boomerang?",
    "answer": "Reverse swaps the order. Boomerang plays forward then back and avoids duplicating the end frames."
  },
  {
    "question": "Why can a very fast GIF look slow in another app?",
    "answer": "The viewer may impose a minimum frame delay. Use a slower multiplier or try the result in that app."
  },
  {
    "question": "What loop value plays once?",
    "answer": "Use −1 to omit the loop extension. Check how the destination app handles it."
  }
]}
        links={[
  {
    "label": "Split out a still frame",
    "href": "/split-gif-frames/"
  },
  {
    "label": "Reduce file size",
    "href": "/compress-gif/"
  }
]}
      />
    </>
  );
}
