import { parseGIF, decompressFrames } from "gifuct-js";
import { GIFEncoder, applyPalette, quantize } from "gifenc";

export type Crop = { x: number; y: number; width: number; height: number };
export interface GifFrame {
  imageData: ImageData;
  delayMs: number;
}

export interface GifTransformOptions {
  crop?: Crop;
  width?: number;
  height?: number;
  speedMultiplier?: number;
  reverse?: boolean;
  boomerang?: boolean;
  dropEveryNthFrame?: number;
  maxColors?: number;
  chromaHex?: string | null;
  chromaTolerance?: number;
  loopCount?: number;
}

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

export function createSampleFrames(width = 360, height = 220): GifFrame[] {
  const frames: GifFrame[] = [];
  const totalFrames = 18;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  for (let i = 0; i < totalFrames; i++) {
    const progress = i / totalFrames;
    const angle = progress * Math.PI * 2;

    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    const cx = width / 2 + Math.cos(angle) * 90;
    const cy = height / 2 + Math.sin(angle * 2) * 35;

    ctx.fillStyle = "#2563eb";
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "600 13px monospace";
    ctx.fillText(`FRAME ${String(i + 1).padStart(2, "0")} / ${totalFrames}`, 16, 26);

    frames.push({
      imageData: ctx.getImageData(0, 0, width, height),
      delayMs: 60,
    });
  }

  return frames;
}

export function applyTransforms(
  sourceFrames: GifFrame[],
  opts: GifTransformOptions
): GifFrame[] {
  let working = [...sourceFrames];

  if (opts.dropEveryNthFrame && opts.dropEveryNthFrame > 1) {
    const step = opts.dropEveryNthFrame;
    working = working.flatMap((frame, index) => index % step ? [] : [{
      ...frame, delayMs: sourceFrames.slice(index, index + step).reduce((ms, current) => ms + current.delayMs, 0)
    }]);
  }

  if (opts.reverse) {
    working.reverse();
  }

  if (opts.boomerang && working.length > 2) {
    const reversedMiddle = working.slice(1, -1).reverse();
    working = [...working, ...reversedMiddle];
  }

  const targetW = opts.width || working[0].imageData.width;
  const targetH = opts.height || working[0].imageData.height;
  const speed = opts.speedMultiplier || 1;

  const srcCanvas = document.createElement("canvas");
  const srcCtx = srcCanvas.getContext("2d")!;

  const dstCanvas = document.createElement("canvas");
  dstCanvas.width = targetW;
  dstCanvas.height = targetH;
  const dstCtx = dstCanvas.getContext("2d", { willReadFrequently: true })!;

  const chromaRgb = opts.chromaHex ? hexToRgb(opts.chromaHex) : null;
  const tol = opts.chromaTolerance ?? 30;

  return working.map((frame) => {
    srcCanvas.width = frame.imageData.width;
    srcCanvas.height = frame.imageData.height;
    srcCtx.putImageData(frame.imageData, 0, 0);

    dstCtx.clearRect(0, 0, targetW, targetH);
    const crop = opts.crop;
    if (crop) dstCtx.drawImage(srcCanvas, crop.x, crop.y, crop.width, crop.height, 0, 0, targetW, targetH);
    else dstCtx.drawImage(srcCanvas, 0, 0, targetW, targetH);

    const outData = dstCtx.getImageData(0, 0, targetW, targetH);

    if (chromaRgb) {
      const px = outData.data;
      for (let i = 0; i < px.length; i += 4) {
        const dr = Math.abs(px[i] - chromaRgb.r);
        const dg = Math.abs(px[i + 1] - chromaRgb.g);
        const db = Math.abs(px[i + 2] - chromaRgb.b);
        if (dr <= tol && dg <= tol && db <= tol) {
          px[i + 3] = 0;
        }
      }
    }

    return {
      imageData: outData,
      delayMs: Math.max(20, Math.round(frame.delayMs / speed)),
    };
  });
}

function hexToRgb(hex: string) {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.substring(0, 2), 16),
    g: parseInt(clean.substring(2, 4), 16),
    b: parseInt(clean.substring(4, 6), 16),
  };
}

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
