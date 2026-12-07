import { readFileSync } from "node:fs";
import { join } from "node:path";

export const guides = [
  { slug: "how-to-edit-a-gif", title: "How to Edit a GIF Without Losing the Animation", description: "Choose the right order for cropping, resizing, playback changes and compression. Check your edited GIF before sharing.", tool: "/", label: "Open the GIF editor", art: "workflow" },
  { slug: "how-to-compress-a-gif", title: "How to Make a GIF File Smaller Without Ruining It", description: "Learn how to make a GIF file smaller by cropping, resizing, reducing colours or removing frames. Check the result so text and motion remain readable.", tool: "/compress-gif/", label: "Open the GIF compressor", art: "compression" },
  { slug: "compress-gif-for-discord", title: "How to Compress a GIF for Discord", description: "Prepare animated GIFs for Discord attachments and custom emoji. Check the actual size target, verify the export and troubleshoot upload failures.", tool: "/compress-gif/", label: "Compress a GIF for Discord", art: "discord" },
  { slug: "how-to-crop-a-gif", title: "How to Crop an Animated GIF Without Cutting Off the Action", description: "Draw a crop rectangle or use exact coordinates. Learn how to keep moving subjects in view and create square animated GIFs.", tool: "/crop-resize-gif/", label: "Open Crop & Resize", art: "crop" },
  { slug: "how-to-resize-a-gif", title: "How to Resize a GIF Without Stretching It", description: "Resize an animated GIF to exact dimensions, preserve aspect ratio and check readability at the final size.", tool: "/crop-resize-gif/", label: "Resize an animated GIF", art: "resize" },
  { slug: "how-to-speed-up-a-gif", title: "How to Speed Up or Slow Down a GIF", description: "Understand frame delay, speed multipliers and why an animation can play differently in another app.", tool: "/gif-speed-loop/", label: "Change GIF speed", art: "speed" },
  { slug: "how-to-reverse-a-gif", title: "How to Reverse a GIF Online or Make It Boomerang", description: "Reverse a GIF online for free or make it play forward and back. Check the first frame, playback timing and turnaround before downloading.", tool: "/gif-speed-loop/", label: "Reverse a GIF", art: "reverse" },
  { slug: "how-to-make-a-gif-loop", title: "How to Make a GIF Loop or Play Once", description: "Set the repeat count, fix visible jumps and check GIF playback in the app where you will share it.", tool: "/gif-speed-loop/", label: "Change GIF loop settings", art: "loop" },
  { slug: "how-to-make-a-gif-transparent", title: "How to Make a GIF Background Transparent", description: "Remove a flat background colour, tune tolerance and check edges across the animation against light and dark backgrounds.", tool: "/transparent-gif/", label: "Open the GIF background remover", art: "transparent" },
  { slug: "how-to-split-a-gif-into-frames", title: "How to Extract Frames from a GIF", description: "Get frames from a GIF as PNG images. Choose one clear frame or extract all frames into a ZIP, and learn what happens to animation timing.", tool: "/split-gif-frames/", label: "Open the GIF frame extractor", art: "split" },
] as const;

export type Guide = typeof guides[number];

export function readGuide(guide: Guide) {
  const body = readFileSync(join(process.cwd(), "content/guides", guide.slug + ".md"), "utf8").trim();
  return body.split(/\n\n+/).map(block => block.startsWith("## ")
    ? { heading: block.slice(3).trim() }
    : { paragraph: block.trim().replace(/\n/g, " ") });
}
