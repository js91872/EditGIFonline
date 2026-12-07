import { GIFEncoder, applyPalette, quantize } from "gifenc";
import type { GifFrame } from "./gif-engine";

export function encodeGifBlob(frames: GifFrame[], options: { maxColors?: number; loopCount?: number } = {}) {
  const encoder = GIFEncoder();
  for (const { imageData, delayMs } of frames) {
    const palette = quantize(imageData.data, options.maxColors ?? 128, {
      format: "rgba4444", oneBitAlpha: true, clearAlpha: true,
    });
    const index = palette.findIndex(color => color[3] === 0);
    const pixels = applyPalette(imageData.data, palette, "rgba4444");
    encoder.writeFrame(pixels, imageData.width, imageData.height, {
      palette, delay: Math.min(655350, delayMs), repeat: options.loopCount ?? 0,
      transparent: index >= 0, transparentIndex: Math.max(0, index), dispose: 2,
    });
  }
  encoder.finish();
  return new Blob([encoder.bytes()], { type: "image/gif" });
}
