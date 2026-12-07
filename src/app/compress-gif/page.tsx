import Link from "next/link";
import { ToolSchema } from "@/components/ToolSchema";
import { pageMetadata } from "@/lib/page-metadata";
import { GifWorkspace } from "@/components/GifWorkspace";
import { ToolGuide } from "@/components/ToolGuide";

export const metadata = pageMetadata("/compress-gif/", "Compress GIF Online", "Reduce animated GIF file size with a custom target, palette and frame controls. Check the measured export size. Your GIF stays on your device.");

export default function CompressGifPage() {
  return (
    <>
      <ToolSchema path="/compress-gif/" title="Compress GIF Online" description={metadata.description ?? ""} />
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Compress a GIF online</h1>
        <p className="mt-1.5 text-sm text-slate-600 sm:text-base">Make an animated GIF file smaller for email, Discord or another app. Set a size target and check the measured result in your browser.</p>
      </div>

      <GifWorkspace mode="compress" />

      <p className="mt-4"><Link href="/guides/how-to-compress-a-gif/" className="underline text-blue-800">Read the illustrated walkthrough</Link></p>
      <ToolGuide
      kind="compress"
        title={"Reduce GIF size with a measurable target"}
        paragraphs={[
  "Choose your GIF and set the byte target for the place where it will be shared. The presets give starting points for common jobs. The actual limit can vary by platform or account, so use the target shown by the destination if its attachment dialogue rejects the file. Edit GIF Online reports the measured output size after encoding.",
  "The colour slider sets a maximum. When a target is present, the compressor tries smaller palettes and dimensions if it needs to. Your chosen frame setting stays in effect. Keeping every second or third frame removes intermediate frames and combines delays to keep the overall playback length close to the original.",
  "Screen recordings often benefit from cropping before compression. Remove unused interface area first and keep the edges around text sharp. For moving footage, fewer frames may make motion look jumpy. Preview the exported file at its actual size before selecting the best settings.",
  "An already optimised GIF may be smaller than a new export. Compare the original size with the download and keep the original if it already fits. If the smallest result is above your target, the tool reports that result so you can try fewer frames or a smaller crop."
]}
        faqs={[
  {
    "question": "Can I adjust colours with a target set?",
    "answer": "Yes. The colour slider is a ceiling, and automatic attempts can use fewer colours."
  },
  {
    "question": "Does the Slack preset also make a square?",
    "answer": "No. Crop the GIF into a square first if the destination needs one. These presets set file-size and palette targets."
  },
  {
    "question": "What if the output is bigger than the source?",
    "answer": "Use the original if it already fits. Otherwise try a smaller crop or a lower frame count."
  },
  {
    "question": "Can I compress an animated GIF without losing quality?",
    "answer": "A smaller export can change colours, detail, dimensions or motion. Crop unused space first, make small adjustments and compare the downloaded GIF with the original."
  }
]}
        links={[
  {
    "label": "Crop before compressing",
    "href": "/crop-resize-gif/"
  },
  {
    "label": "Adjust playback",
    "href": "/gif-speed-loop/"
  }
]}
      />
    </>
  );
}
