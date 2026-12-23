export type Crop = { x: number; y: number; width: number; height: number };
export interface GifFrame {
  imageData: ImageData;
  delayMs: number;
}

export interface GifTransformOptions {
  design?: typeof initialDesign;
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

export const initialDesign = {
  caption: "",
  size: 12,
  color: "#ffffff",
  y: 80,
  turn: 0,
  mirror: false,
  flip: false,
  start: 0,
  end: 0,
  removed: [] as number[],
};
export function createSampleFrames(
  width = 360,
  height = 220,
  scene = "Sunrise",
): GifFrame[] {
  const frames: GifFrame[] = [];
  const totalFrames = 18;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  for (let i = 0; i < totalFrames; i++) {
    const progress = i / totalFrames;
    const angle = progress * Math.PI * 2;

    const disc = (x: number, y: number, r: number, c: string) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };
    ctx.clearRect(0, 0, width, height);
    if (scene === "Sunrise") {
      const sky = ctx.createLinearGradient(0, 0, 0, 180);
      sky.addColorStop(0, "#5e80ef");
      sky.addColorStop(1, "#ffbca0");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);
      disc(182, 88 + 32 * Math.cos(angle), 36, "#ffea93");
      for (const [x, y, col] of [
        [28, 268, "#6159ba"],
        [332, 252, "#453e93"],
        [140, 311, "#202455"],
      ] as const)
        disc(x, y, 165, col);
      for (let j = 0; j < 3; j++)
        disc(
          55 + 14 * j + 12 * Math.sin(angle),
          50,
          10 + (j % 2) * 6,
          "#fff4ea",
        );
    } else if (scene === "Smile") {
      ctx.fillStyle = "#daedff";
      ctx.fillRect(0, 0, width, height);
      const y = 98 + 12 * Math.sin(angle);
      disc(180, y, 67, "#ffbb35");
      for (const x of [156, 204]) disc(x, y - 12, i === 8 ? 2 : 7, "#232544");
      ctx.strokeStyle = "#232544";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(180, y + 4, 26, 0.2, Math.PI - 0.2);
      ctx.stroke();
    } else {
      for (let j = 0; j < 3; j++)
        disc(
          180 + 62 * Math.cos(angle + (j * 2 * Math.PI) / 3),
          110 + 62 * Math.sin(angle + (j * 2 * Math.PI) / 3),
          30,
          ["#155cef", "#14b8a6", "#ff804e"][j],
        );
    }
    frames.push({
      imageData: ctx.getImageData(0, 0, width, height),
      delayMs: 60,
    });
  }

  return frames;
}

export function applyTransforms(
  sourceFrames: GifFrame[],
  opts: GifTransformOptions,
): GifFrame[] {
  let working = [...sourceFrames];

  if (opts.dropEveryNthFrame && opts.dropEveryNthFrame > 1) {
    const step = opts.dropEveryNthFrame;
    working = working.flatMap((frame, index) =>
      index % step
        ? []
        : [
            {
              ...frame,
              delayMs: sourceFrames
                .slice(index, index + step)
                .reduce((ms, current) => ms + current.delayMs, 0),
            },
          ],
    );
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
  const fullFrame =
    !crop ||
    (crop.x === 0 &&
      crop.y === 0 &&
      crop.width === sourceW &&
      crop.height === sourceH);
  const style = opts.design || initialDesign;
  if (
    !style.turn &&
    !style.flip &&
    !style.mirror &&
    !style.caption &&
    !opts.chromaHex &&
    fullFrame &&
    targetW === sourceW &&
    targetH === sourceH
  ) {
    return working.map((frame) => ({
      imageData: frame.imageData,
      delayMs: Math.max(20, Math.round(frame.delayMs / speed)),
    }));
  }

  const srcCanvas = document.createElement("canvas");
  const srcCtx = srcCanvas.getContext("2d")!;

  const dstCanvas = document.createElement("canvas");
  dstCanvas.width = style.turn % 2 ? targetH : targetW;
  dstCanvas.height = style.turn % 2 ? targetW : targetH;
  const { width: w, height: h } = dstCanvas;
  const dstCtx = dstCanvas.getContext("2d", { willReadFrequently: true })!;

  const chromaRgb = opts.chromaHex ? hexToRgb(opts.chromaHex) : null;
  const tol = opts.chromaTolerance ?? 30;

  return working.map((frame) => {
    srcCanvas.width = frame.imageData.width;
    srcCanvas.height = frame.imageData.height;
    srcCtx.putImageData(frame.imageData, 0, 0);

    dstCtx.clearRect(0, 0, w, h);
    dstCtx.save();
    dstCtx.translate(w / 2, h / 2);
    dstCtx.scale(style.mirror ? -1 : 1, style.flip ? -1 : 1);
    dstCtx.rotate((style.turn * Math.PI) / 2);
    dstCtx.translate(-targetW / 2, -targetH / 2);
    if (crop)
      dstCtx.drawImage(
        srcCanvas,
        crop.x,
        crop.y,
        crop.width,
        crop.height,
        0,
        0,
        targetW,
        targetH,
      );
    else dstCtx.drawImage(srcCanvas, 0, 0, targetW, targetH);

    dstCtx.restore();
    let outData = dstCtx.getImageData(0, 0, w, h);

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

    if (style.caption) {
      if (chromaRgb) dstCtx.putImageData(outData, 0, 0);
      const size = (h * style.size) / 100;
      dstCtx.font = "bold " + size + "px sans-serif";
      dstCtx.textAlign = "center";
      dstCtx.textBaseline = "middle";
      dstCtx.lineJoin = "round";
      dstCtx.lineWidth = size * 0.14;
      dstCtx.strokeStyle = "#10182f";
      dstCtx.fillStyle = style.color;
      const y = Math.min(
        h - size * 0.6,
        Math.max(size * 0.6, (h * style.y) / 100),
      );
      dstCtx.strokeText(style.caption, w / 2, y, w * 0.92);
      dstCtx.fillText(style.caption, w / 2, y, w * 0.92);
      outData = dstCtx.getImageData(0, 0, w, h);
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
