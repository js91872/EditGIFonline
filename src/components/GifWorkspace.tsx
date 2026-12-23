"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  applyTransforms,
  initialDesign,
  createSampleFrames,
  GifFrame,
  Crop,
} from "@/lib/gif-engine";
import { Download, Play, Pause, FolderOpen, RotateCcw } from "lucide-react";

export type ToolMode =
  | "all"
  | "compress"
  | "resize"
  | "speed"
  | "transparent"
  | "split"
  | "text"
  | "trim"
  | "rotate"
  | "frames";

interface GifWorkspaceProps {
  mode: ToolMode;
}

export function GifWorkspace({ mode }: GifWorkspaceProps) {
  const [rawFrames, setRawFrames] = useState<GifFrame[]>([]);
  const [origDimensions, setOrigDimensions] = useState({
    width: 360,
    height: 220,
  });
  const [fileName, setFileName] = useState("sample-animation.gif");
  const [origFileSize, setOrigFileSize] = useState<number | null>(null);

  const [targetWidth, setTargetWidth] = useState(360);
  const [targetHeight, setTargetHeight] = useState(220);
  const [drawingCrop, setDrawingCrop] = useState(false);
  const [cropDraft, setCropDraft] = useState<Crop | null>(null);
  const cropStart = useRef<{ x: number; y: number } | null>(null);
  const [crop, setCrop] = useState<Crop>({
    x: 0,
    y: 0,
    width: 360,
    height: 220,
  });
  const [targetKB, setTargetKB] = useState(0);
  const [message, setMessage] = useState("");
  const [outputSize, setOutputSize] = useState<number | null>(null);
  const [lockAspect, setLockAspect] = useState(true);
  const [maxColors, setMaxColors] = useState(mode === "compress" ? 64 : 128);
  const [dropFrameStep, setDropFrameStep] = useState(1);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [reverse, setReverse] = useState(false);
  const [boomerang, setBoomerang] = useState(false);
  const [loopCount, setLoopCount] = useState(0);
  const inputLoopCount = useRef(0);
  const loadSequence = useRef(0);
  const [chromaHex, setChromaHex] = useState<string>("#f1f5f9");
  const [enableChroma, setEnableChroma] = useState(mode === "transparent");
  const [chromaTolerance, setChromaTolerance] = useState(28);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrameIdx, setCurrentFrameIdx] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setRawFrames(createSampleFrames(360, 220));
  }, []);

  const [panel, choose] = useState<ToolMode>(mode === "all" ? "resize" : mode);
  const [design, edit] = useState(initialDesign);
  const [original, compare] = useState(false);
  const [scene, sample] = useState("Sunrise");
  const selected = useMemo(
    () =>
      rawFrames
        .map((_, i) => i)
        .filter(
          (i) =>
            i >= design.start &&
            i < (design.end || rawFrames.length) &&
            !design.removed.includes(i),
        ),
    [rawFrames, design],
  );
  const frameBudget = Math.ceil(selected.length / dropFrameStep);
  const outputFrames =
    boomerang && frameBudget > 2 ? frameBudget * 2 - 2 : frameBudget;
  const exceedsPreviewBudget = targetWidth * targetHeight * outputFrames > 24e6;
  const processedFrames = useMemo(() => {
    if (!selected.length || exceedsPreviewBudget) return [];
    return applyTransforms(
      selected.map((i) => rawFrames[i]),
      {
        design,
        crop,
        width: targetWidth,
        height: targetHeight,
        speedMultiplier,
        reverse,
        boomerang,
        dropEveryNthFrame: dropFrameStep,
        chromaHex: enableChroma ? chromaHex : null,
        chromaTolerance,
      },
    );
  }, [
    rawFrames,
    selected,
    design,
    exceedsPreviewBudget,
    crop,
    targetWidth,
    targetHeight,
    speedMultiplier,
    reverse,
    boomerang,
    dropFrameStep,
    enableChroma,
    chromaHex,
    chromaTolerance,
  ]);

  const preview = original || drawingCrop ? rawFrames : processedFrames;
  useEffect(() => {
    if (preview.length === 0) {
      if (canvasRef.current) {
        canvasRef.current.width = 360;
        canvasRef.current.height = 220;
      }
      return;
    }
    const safeIdx = currentFrameIdx % preview.length;
    const frame = preview[safeIdx];

    const canvas = canvasRef.current;
    if (canvas && frame) {
      canvas.width = frame.imageData.width;
      canvas.height = frame.imageData.height;
      const ctx = canvas.getContext("2d");
      ctx?.putImageData(frame.imageData, 0, 0);
    }

    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      setCurrentFrameIdx((prev) => (prev + 1) % preview.length);
    }, frame.delayMs);

    return () => clearTimeout(timer);
  }, [preview, currentFrameIdx, isPlaying]);

  const snapshot = {
    design,
    crop,
    targetWidth,
    targetHeight,
    speedMultiplier,
    reverse,
    boomerang,
    dropFrameStep,
    enableChroma,
    chromaHex,
    chromaTolerance,
    loopCount,
    targetKB,
    maxColors,
    lockAspect,
  };
  const journal = useRef<{ items: (typeof snapshot)[]; index: number }>({
    items: [],
    index: -1,
  });
  const [, refresh] = useState(0);
  const history = journal.current;
  useEffect(() => {
    if (
      !rawFrames.length ||
      JSON.stringify(history.items[history.index]) === JSON.stringify(snapshot)
    )
      return;
    compare(false);
    history.items.splice(history.index + 1);
    history.items.push(snapshot);
    if (history.items.length > 80) history.items.shift();
    history.index = history.items.length - 1;
    refresh((v) => v + 1);
  }, [
    rawFrames,
    design,
    crop,
    targetWidth,
    targetHeight,
    speedMultiplier,
    reverse,
    boomerang,
    dropFrameStep,
    enableChroma,
    chromaHex,
    chromaTolerance,
    loopCount,
    targetKB,
    maxColors,
    lockAspect,
  ]);
  function restore(delta: number) {
    const v = history.items[history.index + delta];
    if (!v) return;
    history.index += delta;
    setDrawingCrop(false);
    setCropDraft(null);
    compare(false);
    setCurrentFrameIdx(0);
    edit(v.design);
    setCrop(v.crop);
    setTargetWidth(v.targetWidth);
    setTargetHeight(v.targetHeight);
    setSpeedMultiplier(v.speedMultiplier);
    setReverse(v.reverse);
    setBoomerang(v.boomerang);
    setDropFrameStep(v.dropFrameStep);
    setEnableChroma(v.enableChroma);
    setChromaHex(v.chromaHex);
    setChromaTolerance(v.chromaTolerance);
    setLoopCount(v.loopCount);
    setTargetKB(v.targetKB);
    setMaxColors(v.maxColors);
    setLockAspect(v.lockAspect);
  }
  function resetSession() {
    history.items = [];
    history.index = -1;
    edit(initialDesign);
    compare(false);
    setLockAspect(true);
    setDropFrameStep(1);
    setReverse(false);
    setBoomerang(false);
    setSpeedMultiplier(1);
    setTargetKB(0);
    setMaxColors(mode === "compress" ? 64 : 128);
    setChromaHex("#f1f5f9");
    setChromaTolerance(28);
    setEnableChroma(mode === "transparent");
  }
  useEffect(() => {
    const paste = (e: ClipboardEvent) => {
      const file = e.clipboardData?.files[0];
      if (file?.type === "image/gif" && !isExporting) {
        e.preventDefault();
        void handleFileUpload(file);
      }
    };
    document.addEventListener("paste", paste);
    return () => document.removeEventListener("paste", paste);
  }, [isExporting]);
  async function handleFileUpload(file: File) {
    if (isExporting) return;
    const sequence = ++loadSequence.current;
    setMessage("Opening GIF…");
    try {
      const { decodeGifFile } = await import("@/lib/gif-decode");
      if (sequence !== loadSequence.current) return;
      const decoded = await decodeGifFile(file);
      if (sequence !== loadSequence.current) return;
      setDrawingCrop(false);
      cropStart.current = null;
      setCropDraft(null);
      resetSession();
      sample("");
      setRawFrames(decoded.frames);
      setOrigDimensions({ width: decoded.width, height: decoded.height });
      setCrop({ x: 0, y: 0, width: decoded.width, height: decoded.height });
      setTargetWidth(decoded.width);
      setTargetHeight(decoded.height);
      setFileName(file.name);
      setOrigFileSize(file.size);
      inputLoopCount.current = decoded.loopCount;
      setLoopCount(decoded.loopCount);
      setCurrentFrameIdx(0);
      setIsPlaying(false);
      setOutputSize(null);
      setMessage("");
    } catch (error) {
      if (sequence === loadSequence.current)
        setMessage(
          error instanceof Error ? error.message : "Unable to open this GIF.",
        );
    }
  }

  function handleWidthChange(value: number) {
    const width = Math.max(1, Math.min(1920, Math.round(value) || 1));
    setTargetWidth(width);
    if (lockAspect)
      setTargetHeight(
        Math.max(
          1,
          Math.min(1920, Math.round((width * crop.height) / crop.width)),
        ),
      );
  }

  function handleHeightChange(value: number) {
    const height = Math.max(1, Math.min(1920, Math.round(value) || 1));
    setTargetHeight(height);
    if (lockAspect)
      setTargetWidth(
        Math.max(
          1,
          Math.min(1920, Math.round((height * crop.width) / crop.height)),
        ),
      );
  }

  function changeCrop(key: keyof Crop, value: number) {
    const rect = { ...crop, [key]: Math.round(value) || 0 };
    rect.x = Math.min(origDimensions.width - 1, Math.max(0, rect.x));
    rect.y = Math.min(origDimensions.height - 1, Math.max(0, rect.y));
    rect.width = Math.min(
      origDimensions.width - rect.x,
      Math.max(1, rect.width),
    );
    rect.height = Math.min(
      origDimensions.height - rect.y,
      Math.max(1, rect.height),
    );
    setCrop(rect);
    setTargetWidth(rect.width);
    setTargetHeight(rect.height);
  }

  function cropPoint(event: React.PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: Math.min(
        origDimensions.width,
        Math.max(
          0,
          Math.round(
            ((event.clientX - rect.left) * origDimensions.width) / rect.width,
          ),
        ),
      ),
      y: Math.min(
        origDimensions.height,
        Math.max(
          0,
          Math.round(
            ((event.clientY - rect.top) * origDimensions.height) / rect.height,
          ),
        ),
      ),
    };
  }

  function dragCrop(
    event: React.PointerEvent<HTMLCanvasElement>,
    commit = false,
  ) {
    const start = cropStart.current;
    if (!start) return;
    const end = cropPoint(event);
    const selection = {
      x: Math.min(start.x, end.x),
      y: Math.min(start.y, end.y),
      width: Math.abs(end.x - start.x),
      height: Math.abs(end.y - start.y),
    };
    if (!commit) {
      setCropDraft(selection);
      return;
    }
    cropStart.current = null;
    setCropDraft(null);
    if (selection.width < 2 || selection.height < 2) return;
    setCrop(selection);
    setTargetWidth(selection.width);
    setTargetHeight(selection.height);
    setDrawingCrop(false);
  }

  function download(blob: Blob, name: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  const job = useRef<AbortController | null>(null);
  async function handleExportGif() {
    if (!processedFrames.length) return;
    const { signal } = (job.current = new AbortController());
    setIsExporting(true);
    setMessage("");
    setOutputSize(null);
    try {
      const { encodeGifBlob } = await import("@/lib/gif-encode");
      await new Promise((resolve) => setTimeout(resolve, 30));
      let current = await encodeGifBlob(
        processedFrames,
        { maxColors, loopCount },
        signal,
      );
      const limit = targetKB * 1024;
      if (limit && current.size > limit) {
        for (const scale of [1, 0.8, 0.6, 0.45, 0.3, 0.2]) {
          const frames =
            scale === 1
              ? processedFrames
              : applyTransforms(processedFrames, {
                  width: Math.max(
                    1,
                    Math.round(processedFrames[0].imageData.width * scale),
                  ),
                  height: Math.max(
                    1,
                    Math.round(processedFrames[0].imageData.height * scale),
                  ),
                });
          for (const colors of new Set(
            [maxColors, 96, 64, 32, 16].filter((count) => count <= maxColors),
          )) {
            if (scale === 1 && colors === maxColors) continue;
            const candidate = await encodeGifBlob(
              frames,
              { maxColors: colors, loopCount },
              signal,
            );
            if (candidate.size < current.size || candidate.size <= limit)
              current = candidate;
            if (current.size <= limit) break;
          }
          if (current.size <= limit) break;
          await new Promise((resolve) => setTimeout(resolve, 0));
        }
      }
      setOutputSize(current.size);
      setMessage(
        limit
          ? current.size <= limit
            ? "Export meets your size target."
            : "The smallest export is above your target. Try keeping fewer frames or reducing the dimensions."
          : "GIF exported.",
      );
      download(current, fileName.replace(/\.gif$/i, "") + "-edited.gif");
    } catch {
      setMessage(
        "The GIF could not be exported. Try smaller dimensions or fewer frames.",
      );
    } finally {
      if (signal.aborted) setMessage("Export cancelled.");
      job.current = null;
      setIsExporting(false);
    }
  }

  async function handleZip() {
    if (!processedFrames.length) return;
    const { signal } = (job.current = new AbortController());
    setIsExporting(true);
    setMessage("");
    try {
      const { zipSync } = await import("fflate");
      const entries: Record<string, Uint8Array> = {};
      const canvas = document.createElement("canvas");
      for (const [index, frame] of processedFrames.entries()) {
        signal.throwIfAborted();
        canvas.width = frame.imageData.width;
        canvas.height = frame.imageData.height;
        canvas.getContext("2d")!.putImageData(frame.imageData, 0, 0);
        const png = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, "image/png"),
        );
        if (!png) throw new Error("PNG encode failed");
        entries["frame-" + String(index + 1).padStart(4, "0") + ".png"] =
          new Uint8Array(await png.arrayBuffer());
      }
      signal.throwIfAborted();
      download(
        new Blob([new Uint8Array(zipSync(entries, { level: 0 }))], {
          type: "application/zip",
        }),
        fileName.replace(/\.gif$/i, "") + "-frames.zip",
      );
      setMessage(processedFrames.length + " PNG frames exported.");
    } catch {
      setMessage(
        "Unable to prepare the frame archive. Try downloading frames individually.",
      );
    } finally {
      if (signal.aborted) setMessage("Export cancelled.");
      job.current = null;
      setIsExporting(false);
    }
  }

  function handleDownloadSingleFrame(idx: number) {
    const frame = processedFrames[idx];
    if (!frame) return;
    const c = document.createElement("canvas");
    c.width = frame.imageData.width;
    c.height = frame.imageData.height;
    c.getContext("2d")?.putImageData(frame.imageData, 0, 0);
    c.toBlob((blob) => {
      if (!blob) return;
      download(blob, `frame-${String(idx + 1).padStart(2, "0")}.png`);
    }, "image/png");
  }

  const duration = (n: number) =>
    rawFrames.slice(0, n).reduce((t, f) => t + f.delayMs, 0);
  const last = design.end || rawFrames.length;
  const panels = [
    ["resize", "Crop & resize"],
    ["text", "Add text"],
    ["trim", "Trim"],
    ["frames", "Frames"],
    ["rotate", "Rotate & flip"],
    ["speed", "Speed & loop"],
    ["compress", "Compress"],
    ["transparent", "Background"],
  ] as const;
  return (
    <section className="studio-shell rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="gif-file-actions">
          <button
            type="button"
            aria-describedby="local-editing-note"
            disabled={isExporting}
            onClick={() => fileInputRef.current?.click()}
            className="choose-gif-button"
          >
            <FolderOpen className="h-4 w-4" aria-hidden="true" />
            Choose GIF
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".gif,image/gif"
            className="hidden"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0];
              event.currentTarget.value = "";
              if (file) void handleFileUpload(file);
            }}
          />
          <span className="gif-file-name" title={fileName}>
            {fileName}
          </span>
        </div>

        <p id="local-editing-note" className="text-sm text-slate-600">
          Drop a GIF on the preview or paste it. Files stay on your device.{" "}
          <a href="/privacy/" className="underline underline-offset-2">
            Privacy details
          </a>
        </p>
      </div>

      {mode !== "split" && (
        <div className="edit-tabs" role="group" aria-label="Editing tools">
          {panels.map(([key, name]) => (
            <button
              key={key}
              aria-pressed={panel === key}
              onClick={() => {
                choose(key);
                setDrawingCrop(false);
                compare(false);
                setCropDraft(null);
              }}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div
          className="preview-bay flex flex-col items-center justify-center rounded-lg border border-slate-200 p-4 checkerboard lg:col-span-7"
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            const file = event.dataTransfer.files[0];
            if (file) void handleFileUpload(file);
          }}
        >
          <div className="crop-stage">
            <canvas
              ref={canvasRef}
              width={360}
              height={220}
              role="img"
              aria-label={
                drawingCrop
                  ? "Original GIF frame for crop selection"
                  : "GIF frame preview"
              }
              className={drawingCrop ? "is-cropping" : undefined}
              onPointerDown={(event) => {
                if (drawingCrop) {
                  event.currentTarget.setPointerCapture(event.pointerId);
                  cropStart.current = cropPoint(event);
                }
              }}
              onPointerMove={(event) => dragCrop(event)}
              onPointerUp={(event) => dragCrop(event, true)}
              onPointerCancel={() => {
                cropStart.current = null;
                setCropDraft(null);
              }}
            />
            {drawingCrop && cropDraft && (
              <div
                className="crop-overlay"
                aria-hidden="true"
                style={{
                  left: (cropDraft.x / origDimensions.width) * 100 + "%",
                  top: (cropDraft.y / origDimensions.height) * 100 + "%",
                  width: (cropDraft.width / origDimensions.width) * 100 + "%",
                  height:
                    (cropDraft.height / origDimensions.height) * 100 + "%",
                }}
              />
            )}
          </div>
          {drawingCrop && (
            <p className="mt-2 rounded bg-white px-2 py-1 text-sm">
              Drag across the original frame to choose the crop area.
            </p>
          )}

          <div className="mt-4 flex w-full max-w-md items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2">
            <button
              type="button"
              disabled={!preview.length}
              onClick={() => setIsPlaying(!isPlaying)}
              className="grid size-11 shrink-0 place-items-center rounded text-slate-700 hover:bg-slate-100"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>
            <input
              type="range"
              aria-label="Preview frame"
              aria-valuetext={
                preview.length
                  ? `Frame ${(currentFrameIdx % preview.length) + 1} of ${preview.length}`
                  : undefined
              }
              disabled={!preview.length}
              min={0}
              max={Math.max(0, preview.length - 1)}
              value={currentFrameIdx % Math.max(1, preview.length)}
              onChange={(e) => {
                setIsPlaying(false);
                setCurrentFrameIdx(Number(e.target.value));
              }}
              className="h-1.5 w-full cursor-pointer accent-slate-900"
            />
            <span className="text-xs font-mono text-slate-600">
              {preview.length ? (currentFrameIdx % preview.length) + 1 : 0}/
              {preview.length}
            </span>
          </div>
          <dl className="preview-stats">
            <div>
              <dt>Canvas</dt>
              <dd>
                {processedFrames[0]?.imageData.width} ×{" "}
                {processedFrames[0]?.imageData.height}
              </dd>
            </div>
            <div>
              <dt>Frames</dt>
              <dd>{processedFrames.length}</dd>
            </div>
            <div>
              <dt>Input</dt>
              <dd>
                {origFileSize === null
                  ? "Sample"
                  : (origFileSize / 1024).toFixed(1) + " KiB"}
              </dd>
            </div>
            <div>
              <dt>Last export</dt>
              <dd>
                {outputSize === null
                  ? "—"
                  : (outputSize / 1024).toFixed(1) + " KiB"}
              </dd>
            </div>
          </dl>
          <div className="edit-tabs small">
            <button disabled={history.index <= 0} onClick={() => restore(-1)}>
              Undo
            </button>
            <button
              disabled={history.index + 1 >= history.items.length}
              onClick={() => restore(1)}
            >
              Redo
            </button>
            <button
              aria-pressed={original}
              onClick={() => {
                setCurrentFrameIdx(0);
                compare(!original);
                setDrawingCrop(false);
              }}
            >
              {original ? "View edit" : "View original"}
            </button>
            {scene && (
              <select
                aria-label="Try sample"
                value={scene}
                onChange={(e) => {
                  sample(e.target.value);
                  setRawFrames(createSampleFrames(360, 220, e.target.value));
                  setCurrentFrameIdx(0);
                  setOutputSize(null);
                  setMessage("");
                }}
              >
                {["Sunrise", "Smile", "Orbit"].map((n) => (
                  <option key={n} value={n}>
                    Try {n}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        <div className="inspector flex flex-col justify-between space-y-5 lg:col-span-5">
          <div className="space-y-4">
            {panel === "text" && (
              <div className="edit-box">
                <h2>Add a caption</h2>
                <label>
                  Text on every frame
                  <input
                    type="text"
                    maxLength={100}
                    placeholder="Type a short caption"
                    value={design.caption}
                    onChange={(e) =>
                      edit({ ...design, caption: e.target.value })
                    }
                  />
                </label>
                <label>
                  Size · {design.size}% of height
                  <input
                    type="range"
                    min={4}
                    max={32}
                    value={design.size}
                    onChange={(e) => edit({ ...design, size: +e.target.value })}
                  />
                </label>
                <label>
                  Vertical position
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={design.y}
                    onChange={(e) => edit({ ...design, y: +e.target.value })}
                  />
                </label>
                <label>
                  Text colour
                  <input
                    type="color"
                    value={design.color}
                    onChange={(e) => edit({ ...design, color: e.target.value })}
                  />
                </label>
                <p>
                  {(targetHeight * design.size) / 100 < 9
                    ? "Small canvas. Enlarge the output or increase text size. "
                    : ""}
                  Use one short line. Long captions narrow to fit the canvas.
                </p>
              </div>
            )}
            {panel === "rotate" && (
              <div className="edit-box">
                <h2>Orientation · {design.turn * 90}° clockwise</h2>
                <div className="edit-tabs">
                  {[0, 1, 2, 3].map((turn) => (
                    <button
                      key={turn}
                      aria-pressed={turn === design.turn}
                      onClick={() => edit({ ...design, turn })}
                    >
                      {turn * 90}°
                    </button>
                  ))}
                </div>
                <label>
                  <input
                    type="checkbox"
                    checked={design.mirror}
                    onChange={() => edit({ ...design, mirror: !design.mirror })}
                  />{" "}
                  Flip horizontally
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={design.flip}
                    onChange={() => edit({ ...design, flip: !design.flip })}
                  />{" "}
                  Flip vertically
                </label>
                <p>Flips apply after rotation. New captions stay upright.</p>
              </div>
            )}
            {panel === "trim" && rawFrames.length > 0 && (
              <div className="edit-box">
                <h2>Trim by source time</h2>
                <label>
                  Start · {duration(design.start) / 1000}s · frame{" "}
                  {design.start + 1}
                  <input
                    aria-label="Start frame"
                    type="range"
                    min={1}
                    max={last}
                    value={design.start + 1}
                    onChange={(e) => {
                      edit({ ...design, start: +e.target.value - 1 });
                      setCurrentFrameIdx(0);
                    }}
                  />
                </label>
                <label>
                  End · {duration(last) / 1000}s · frame {last}
                  <input
                    aria-label="End frame"
                    type="range"
                    min={design.start + 1}
                    max={rawFrames.length}
                    value={last}
                    onChange={(e) => edit({ ...design, end: +e.target.value })}
                  />
                </label>
                <p>
                  Keep both endpoints. The handles snap to whole frames. Use
                  Frames to skip a shot inside this range.
                </p>
                <button onClick={() => edit({ ...design, start: 0, end: 0 })}>
                  Keep full range
                </button>
              </div>
            )}
            {panel === "frames" && (
              <div className="edit-box">
                <h2>Remove individual frames</h2>
                <p>
                  Choose source numbers to skip. Select again to restore.
                  Trimmed frames are disabled.
                </p>
                <button
                  disabled={!rawFrames.length}
                  onClick={() => {
                    compare(true);
                    setIsPlaying(false);
                    setCurrentFrameIdx(0);
                  }}
                >
                  Inspect source frames
                </button>
                {original && (
                  <p>
                    Source frame {currentFrameIdx + 1} ·{" "}
                    {rawFrames[currentFrameIdx]?.delayMs} ms
                  </p>
                )}
                <div className="edit-tabs frame-list">
                  {rawFrames.map((f, i) => (
                    <button
                      key={i}
                      title={f.delayMs + " ms"}
                      aria-label={"Skip frame " + (i + 1)}
                      disabled={
                        i < design.start ||
                        i >= last ||
                        (selected.length === 1 && selected[0] === i)
                      }
                      aria-pressed={design.removed.includes(i)}
                      onClick={() => {
                        compare(false);
                        setCurrentFrameIdx(0);
                        edit({
                          ...design,
                          removed: design.removed.includes(i)
                            ? design.removed.filter((n) => n !== i)
                            : [...design.removed, i],
                        });
                      }}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button onClick={() => edit({ ...design, removed: [] })}>
                  Restore skipped frames
                </button>
              </div>
            )}
            {panel === "compress" && (
              <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <h2 className="text-sm font-semibold text-slate-900">
                  Compression & Presets
                </h2>
                <div className="preset-grid">
                  {[
                    [10240, 128, "Discord attachment", "10 MiB"],
                    [128, 32, "Slack custom emoji", "128 KiB"],
                    [1024, 64, "Email", "1 MiB"],
                    [5120, 96, "X mobile post", "5 MiB"],
                  ].map(([size, colours, label, unit]) => (
                    <button
                      type="button"
                      key={size}
                      aria-pressed={targetKB === size && maxColors === colours}
                      onClick={() => {
                        setTargetKB(Number(size));
                        setMaxColors(Number(colours));
                      }}
                    >
                      <strong>{label}</strong>
                      <small>
                        {unit} target · {colours} colours
                      </small>
                    </button>
                  ))}
                </div>
                <label className="block text-sm">
                  Target size (KiB)
                  <input
                    type="number"
                    min={0}
                    max={100000}
                    value={targetKB}
                    onChange={(event) =>
                      setTargetKB(
                        Math.min(100000, Math.max(0, +event.target.value)),
                      )
                    }
                    className="numeric"
                  />
                </label>
                <p className="text-xs text-slate-600">
                  Use 0 for manual sizing. A target may reduce colours or
                  dimensions while keeping your frame selection.
                </p>

                <div>
                  <label
                    htmlFor="gif-colours"
                    className="flex justify-between text-xs font-medium text-slate-700"
                  >
                    <span>Colour palette limit</span>
                    <span className="font-mono">{maxColors} colors</span>
                  </label>
                  <input
                    type="range"
                    id="gif-colours"
                    min={8}
                    max={256}
                    step={8}
                    value={maxColors}
                    onChange={(e) => setMaxColors(Number(e.target.value))}
                    className="mt-1 w-full accent-slate-900"
                  />
                </div>

                <div>
                  <label
                    htmlFor="gif-frame-reduction"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Frame reduction
                  </label>
                  <select
                    id="gif-frame-reduction"
                    value={dropFrameStep}
                    onChange={(e) => setDropFrameStep(Number(e.target.value))}
                    className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
                  >
                    <option value={1}>Keep all frames (100%)</option>
                    <option value={2}>Keep every 2nd frame</option>
                    <option value={3}>Keep every 3rd frame</option>
                  </select>
                </div>
              </div>
            )}

            {panel === "resize" && (
              <div>
                <fieldset className="crop-fields">
                  <legend>Crop area (px)</legend>
                  <button
                    type="button"
                    className="crop-toggle"
                    aria-pressed={drawingCrop}
                    onClick={() => {
                      compare(false);
                      setDrawingCrop(!drawingCrop);
                      setCropDraft(null);
                      cropStart.current = null;
                      setIsPlaying(false);
                    }}
                  >
                    {drawingCrop ? "Cancel crop selection" : "Draw crop box"}
                  </button>
                  {(
                    [
                      ["x", "Left"],
                      ["y", "Top"],
                      ["width", "Crop width"],
                      ["height", "Crop height"],
                    ] as const
                  ).map(([key, label]) => (
                    <label key={key}>
                      {label}
                      <input
                        type="number"
                        className="numeric"
                        value={crop[key]}
                        onChange={(event) =>
                          changeCrop(key, +event.target.value)
                        }
                      />
                    </label>
                  ))}
                </fieldset>
                <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-slate-900">
                      Dimensions (px)
                    </h2>
                    <label className="flex items-center gap-1.5 text-xs text-slate-600">
                      <input
                        type="checkbox"
                        checked={lockAspect}
                        onChange={(e) => setLockAspect(e.target.checked)}
                      />
                      Lock ratio
                    </label>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="gif-width"
                        className="block text-xs text-slate-600"
                      >
                        Output width
                      </label>
                      <input
                        type="number"
                        id="gif-width"
                        value={targetWidth}
                        onChange={(e) =>
                          handleWidthChange(Number(e.target.value))
                        }
                        className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="gif-height"
                        className="block text-xs text-slate-600"
                      >
                        Output height
                      </label>
                      <input
                        type="number"
                        id="gif-height"
                        value={targetHeight}
                        onChange={(e) =>
                          handleHeightChange(Number(e.target.value))
                        }
                        className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {panel === "speed" && (
              <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <h2 className="text-sm font-semibold text-slate-900">
                  Speed & Playback
                </h2>
                <div>
                  <label
                    htmlFor="gif-speed"
                    className="flex justify-between text-xs font-medium text-slate-700"
                  >
                    <span>Playback speed</span>
                    <span className="font-mono">
                      {speedMultiplier.toFixed(2)}x
                    </span>
                  </label>
                  <input
                    type="range"
                    id="gif-speed"
                    min={0.25}
                    max={3}
                    step={0.25}
                    value={speedMultiplier}
                    onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
                    className="mt-1 w-full accent-slate-900"
                  />
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-slate-700">
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={reverse}
                      onChange={(e) => setReverse(e.target.checked)}
                    />
                    Reverse frames
                  </label>
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={boomerang}
                      onChange={(e) => setBoomerang(e.target.checked)}
                    />
                    Boomerang loop
                  </label>
                </div>
                <div>
                  <select
                    className="numeric"
                    aria-label="Loop mode"
                    value={Math.min(loopCount, 1)}
                    onChange={(e) => setLoopCount(+e.target.value)}
                  >
                    <option value="-1">Play once</option>
                    <option value="0">Loop forever</option>
                    <option value="1">Custom repeats</option>
                  </select>
                  {loopCount > 0 && (
                    <>
                      <label
                        htmlFor="gif-repeat"
                        className="block text-xs font-medium text-slate-700"
                      >
                        Repeat count
                      </label>
                      <input
                        type="number"
                        id="gif-repeat"
                        min={1}
                        max={65535}
                        value={loopCount}
                        onChange={(e) =>
                          setLoopCount(
                            Math.max(
                              1,
                              Math.min(
                                65535,
                                Math.round(Number(e.target.value)),
                              ),
                            ),
                          )
                        }
                        className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-mono"
                      />
                    </>
                  )}
                </div>
              </div>
            )}

            {panel === "transparent" && (
              <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-900">
                    Remove Background Color
                  </h2>
                  <input
                    type="checkbox"
                    aria-label="Remove the selected background colour"
                    checked={enableChroma}
                    onChange={(e) => setEnableChroma(e.target.checked)}
                  />
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    aria-label="Background colour to remove"
                    value={chromaHex}
                    onChange={(e) => setChromaHex(e.target.value)}
                    className="h-9 w-12 cursor-pointer rounded border border-slate-300"
                  />
                  <div className="flex-1">
                    <label
                      htmlFor="gif-tolerance"
                      className="flex justify-between text-xs text-slate-600"
                    >
                      <span>Tolerance</span>
                      <span>{chromaTolerance}</span>
                    </label>
                    <input
                      type="range"
                      id="gif-tolerance"
                      min={5}
                      max={100}
                      value={chromaTolerance}
                      onChange={(e) =>
                        setChromaTolerance(Number(e.target.value))
                      }
                      className="w-full accent-slate-900"
                    />
                  </div>
                </div>
              </div>
            )}

            {mode === "split" && (
              <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <h2 className="text-sm font-semibold text-slate-900">
                  Extracted PNG Frames ({processedFrames.length})
                </h2>
                <p className="text-xs text-slate-600">
                  Click any frame number below to download that individual frame
                  as a lossless PNG.
                </p>
                <div className="grid max-h-48 grid-cols-4 gap-2 overflow-y-auto pt-1">
                  {processedFrames.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleDownloadSingleFrame(idx)}
                      className="rounded border border-slate-300 bg-white py-1.5 text-xs font-mono hover:bg-slate-900 hover:text-white"
                    >
                      PNG #{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="export-row flex items-center gap-2 pt-2">
            {isExporting && (
              <button className="p-2" onClick={() => job.current?.abort()}>
                Cancel
              </button>
            )}
            <button
              type="button"
              onClick={mode === "split" ? handleZip : handleExportGif}
              disabled={isExporting || !processedFrames.length}
              className="flex flex-1 items-center justify-center gap-2 min-h-11 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              {isExporting
                ? "Preparing download…"
                : mode === "split"
                  ? "Download all as ZIP"
                  : "Download Edited GIF"}
            </button>
            <button
              type="button"
              onClick={() => {
                edit(initialDesign);
                compare(false);
                setLockAspect(true);
                setTargetWidth(origDimensions.width);
                setTargetHeight(origDimensions.height);
                setSpeedMultiplier(1);
                setLoopCount(inputLoopCount.current);
                setReverse(false);
                setBoomerang(false);
                setDropFrameStep(1);
                setTargetKB(0);
                setDrawingCrop(false);
                setCropDraft(null);
                cropStart.current = null;
                setMaxColors(mode === "compress" ? 64 : 128);
                setCrop({
                  x: 0,
                  y: 0,
                  width: origDimensions.width,
                  height: origDimensions.height,
                });
                setEnableChroma(mode === "transparent");
                setChromaHex("#f1f5f9");
                setChromaTolerance(28);
                setOutputSize(null);
                setMessage("");
              }}
              aria-label="Reset adjustments"
              title="Reset adjustments"
              className="grid size-11 shrink-0 place-items-center rounded-lg border border-slate-300 bg-white p-2.5 text-slate-600 hover:bg-slate-100"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
      <p role="status" className="studio-status">
        {exceedsPreviewBudget
          ? "These settings exceed the local preview limit. Reduce the dimensions or keep fewer frames."
          : rawFrames.length && !selected.length
            ? "No frames left. Restore skipped frames or extend the trim range."
            : message}
      </p>
    </section>
  );
}
