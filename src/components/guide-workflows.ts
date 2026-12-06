import type { GuideKind } from "./GuideVisual";

export const GUIDE_WORKFLOWS: Record<GuideKind, { steps: string[]; checkTitle: string; check: string }> = {
  studio: {
    steps: ["Choose a GIF from your device, or use the sample already in the preview.", "Scrub the frames to see where the edit matters. Crop, resize or change playback, then check the result at more than one point in the animation.", "Download a separate copy and open it in the app where you plan to use it."],
    checkTitle: "Choose the order of edits",
    check: "For a large screen recording, crop the empty margins before compressing. For a clear still image, skip GIF export and extract a single PNG. The tool cards above open the controls for each job.",
  },
  compress: {
    steps: ["Enter your destination’s limit in KiB, or leave the target at 0 for manual compression.", "Choose a colour limit and decide whether to keep all frames. With a target set, the editor can also try a smaller canvas.", "Download the result and read the measured export size. For uploads with strict limits, verify the output is within the target."],
    checkTitle: "When the GIF contains small text",
    check: "Crop the empty space first and keep all frames if the movement matters. For a screen recording, try a smaller palette before changing dimensions. For footage with gradients or shadows, preserve more colours and consider scaling the canvas instead. If the reported size is still too large, select fewer frames or crop more tightly.",
  },
  crop: {
    steps: ["Choose Draw crop box and drag over the original preview. For a repeatable layout, enter Left, Top, Crop width and Crop height in pixels.", "Scrub the animation to check the subject stays inside the crop, especially at the first and last frame.", "Set the output dimensions and use Lock ratio to keep the shape of the crop when resizing."],
    checkTitle: "A square crop for an avatar",
    check: "For a 640 × 360 GIF, use Left 140, Top 0 and a 360 × 360 crop. Set the output to 128 × 128 if you need a compact square icon. If the subject moves off centre, use a wider crop or move the crop box before exporting.",
  },
  speed: {
    steps: ["Compare two points in the animation using the frame slider, then change the speed multiplier.", "Choose Reverse to play backwards or Boomerang to run forward and back. Set the repeat count for the intended viewer.", "Play the edited sequence and check it in the destination app after downloading."],
    checkTitle: "When the animation looks too fast",
    check: "A walkthrough with 100 ms frames becomes 50 ms per frame at 2×. If a label flashes past, try an intermediate speed. If an app still plays it differently, that viewer may handle short GIF delays differently. For a single pass, set repeat count to −1 and confirm the app honours it.",
  },
  transparent: {
    steps: ["Turn on background colour removal and choose the flat colour you want to remove.", "Start with a low tolerance. Check frames where the subject moves or touches the background.", "Download the GIF and review the edges on a light and a dark surface."],
    checkTitle: "When the subject starts to disappear",
    check: "The colour rule applies to the whole frame. If a white logo fades while removing a white background, reduce tolerance and check the source artwork. Similar-coloured parts of the subject may require a different source. GIF pixels are either clear or opaque, so a faint outline can remain around soft edges.",
  },
  split: {
    steps: ["Open the animation and use the scrubber to find the still you need.", "Click the matching PNG button for one frame, or choose Download all as ZIP for the whole sequence.", "Open the archive and sort by filename to preserve playback order."],
    checkTitle: "When a ZIP is larger than the original",
    check: "A GIF can store only the pixels that changed between frames. Each PNG in the ZIP contains a complete still, which can take more space. If you need just one screenshot, download that frame. Keep the source GIF if you’ll need its frame delays later.",
  },
};
