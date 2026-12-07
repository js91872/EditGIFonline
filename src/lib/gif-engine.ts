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

  const { crop } = opts;
  const { width: sourceW, height: sourceH } = working[0].imageData;
  const fullFrame = !crop || (crop.x === 0 && crop.y === 0 && crop.width === sourceW && crop.height === sourceH);
  if (!opts.chromaHex && fullFrame && targetW === sourceW && targetH === sourceH) {
    return working.map(frame => ({
      imageData: frame.imageData,
      delayMs: Math.max(20, Math.round(frame.delayMs / speed)),
    }));
  }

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
