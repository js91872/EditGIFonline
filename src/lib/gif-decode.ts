import { parseGIF, decompressFrames } from "gifuct-js";

export async function decodeGifFile(file: File) {
  if (file.size > 32 * 1024 * 1024) throw new Error("Choose a GIF under 32 MiB.");
  const buffer = await file.arrayBuffer();
  if (!/^GIF8[79]a$/.test(new TextDecoder().decode(buffer.slice(0, 6)))) throw new Error("This file is not a GIF.");
  const parsed = parseGIF(buffer);
  const { width, height } = parsed.lsd;
  const images = parsed.frames.filter(frame => "image" in frame);
  if (!width || !height || !images.length || images.length > 500 || width * height * images.length > 24e6)
    throw new Error("This animation is too large. Try fewer frames or smaller dimensions.");
  for (const frame of images) {
    const d = frame.image.descriptor;
    if (!d.width || !d.height || d.left + d.width > width || d.top + d.height > height)
      throw new Error("The GIF contains an invalid frame rectangle.");
  }
  const stage = document.createElement("canvas");
  stage.width = width;
  stage.height = height;
  const ctx = stage.getContext("2d", { willReadFrequently: true })!;
  const layer = document.createElement("canvas");
  const frameCtx = layer.getContext("2d")!;
  const frames = decompressFrames(parsed, true).map(frame => {
    const { left, top, width: w, height: h } = frame.dims;
    const previous = frame.disposalType === 3 ? ctx.getImageData(left, top, w, h) : null;
    layer.width = w;
    layer.height = h;
    frameCtx.putImageData(new ImageData(new Uint8ClampedArray(frame.patch), w, h), 0, 0);
    ctx.drawImage(layer, left, top);
    const imageData = ctx.getImageData(0, 0, width, height);
    if (frame.disposalType === 2) ctx.clearRect(left, top, w, h);
    if (previous) ctx.putImageData(previous, left, top);
    return { imageData, delayMs: frame.delay || 100 };
  });
  const loop = parsed.frames.find(frame => "application" in frame && frame.application.id === "NETSCAPE2.0");
  const blocks = loop && "application" in loop ? loop.application.blocks : undefined;
  return { width, height, frames, loopCount: blocks && blocks.length >= 3 ? blocks[1] | blocks[2] << 8 : -1 };
}
