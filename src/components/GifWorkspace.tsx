"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  applyTransforms,
  createSampleFrames,
  GifFrame,
  Crop,
} from "@/lib/gif-engine";
import { Download, Play, Pause, FolderOpen, RotateCcw } from "lucide-react";

export type ToolMode = "all" | "compress" | "resize" | "speed" | "transparent" | "split";

interface GifWorkspaceProps {
  mode: ToolMode;
}

export function GifWorkspace({ mode }: GifWorkspaceProps) {
  const [rawFrames, setRawFrames] = useState<GifFrame[]>([]);
  const [origDimensions, setOrigDimensions] = useState({ width: 360, height: 220 });
  const [fileName, setFileName] = useState("sample-animation.gif");
  const [origFileSize, setOrigFileSize] = useState<number | null>(null);

  const [targetWidth, setTargetWidth] = useState(360);
  const [targetHeight, setTargetHeight] = useState(220);
  const [drawingCrop, setDrawingCrop] = useState(false);
  const [cropDraft, setCropDraft] = useState<Crop | null>(null);
  const cropStart = useRef<{ x: number; y: number } | null>(null);
  const [crop, setCrop] = useState<Crop>({ x: 0, y: 0, width: 360, height: 220 });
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

  const frameBudget = Math.ceil(rawFrames.length / dropFrameStep);
  const outputFrames = boomerang && frameBudget > 2 ? frameBudget * 2 - 2 : frameBudget;
  const exceedsPreviewBudget = targetWidth * targetHeight * outputFrames > 24e6;
  const processedFrames = useMemo(() => {
    if (rawFrames.length === 0 || exceedsPreviewBudget) return [];
    return applyTransforms(rawFrames, {
      crop,
      width: targetWidth,
      height: targetHeight,
      speedMultiplier,
      reverse,
      boomerang,
      dropEveryNthFrame: dropFrameStep,
      chromaHex: enableChroma ? chromaHex : null,
      chromaTolerance,
    });
  }, [
    rawFrames,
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

  useEffect(() => {
    if (processedFrames.length === 0) {
      if (canvasRef.current) {
        canvasRef.current.width = 360;
        canvasRef.current.height = 220;
      }
      return;
    }
    const safeIdx = currentFrameIdx % processedFrames.length;
    const frame = drawingCrop ? rawFrames[safeIdx % rawFrames.length] : processedFrames[safeIdx];

    const canvas = canvasRef.current;
    if (canvas && frame) {
      canvas.width = frame.imageData.width;
      canvas.height = frame.imageData.height;
      const ctx = canvas.getContext("2d");
      ctx?.putImageData(frame.imageData, 0, 0);
    }

    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      setCurrentFrameIdx((prev) => (prev + 1) % processedFrames.length);
    }, frame.delayMs);

    return () => clearTimeout(timer);
  }, [processedFrames, rawFrames, drawingCrop, currentFrameIdx, isPlaying]);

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
      if (sequence === loadSequence.current) setMessage(error instanceof Error ? error.message : "Unable to open this GIF.");
    }
  }

  function handleWidthChange(value: number) {
    const width = Math.max(1, Math.min(1920, Math.round(value) || 1));
    setTargetWidth(width);
    if (lockAspect) setTargetHeight(Math.max(1, Math.min(1920, Math.round(width * crop.height / crop.width))));
  }

  function handleHeightChange(value: number) {
    const height = Math.max(1, Math.min(1920, Math.round(value) || 1));
    setTargetHeight(height);
    if (lockAspect) setTargetWidth(Math.max(1, Math.min(1920, Math.round(height * crop.width / crop.height))));
  }

  function changeCrop(key: keyof Crop, value: number) {
    const rect = { ...crop, [key]: Math.round(value) || 0 };
    rect.x = Math.min(origDimensions.width - 1, Math.max(0, rect.x));
    rect.y = Math.min(origDimensions.height - 1, Math.max(0, rect.y));
    rect.width = Math.min(origDimensions.width - rect.x, Math.max(1, rect.width));
    rect.height = Math.min(origDimensions.height - rect.y, Math.max(1, rect.height));
    setCrop(rect);
    setTargetWidth(rect.width);
    setTargetHeight(rect.height);
  }

  function cropPoint(event: React.PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: Math.min(origDimensions.width, Math.max(0, Math.round((event.clientX - rect.left) * origDimensions.width / rect.width))),
      y: Math.min(origDimensions.height, Math.max(0, Math.round((event.clientY - rect.top) * origDimensions.height / rect.height))),
    };
  }

  function dragCrop(event: React.PointerEvent<HTMLCanvasElement>, commit = false) {
    const start = cropStart.current;
    if (!start) return;
    const end = cropPoint(event);
    const selection = {
      x: Math.min(start.x, end.x), y: Math.min(start.y, end.y),
      width: Math.abs(end.x - start.x), height: Math.abs(end.y - start.y),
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

  async function handleExportGif() {
    if (!processedFrames.length) return;
    setIsExporting(true);
    setMessage("");
    setOutputSize(null);
    try {
      const { encodeGifBlob } = await import("@/lib/gif-encode");
      await new Promise(resolve => setTimeout(resolve, 30));
      let current = encodeGifBlob(processedFrames, { maxColors, loopCount });
      const limit = targetKB * 1024;
      if (limit && current.size > limit) {
        for (const scale of [1, .8, .6, .45, .3, .2]) {
          const frames = scale === 1 ? processedFrames : applyTransforms(processedFrames, {
            width: Math.max(1, Math.round(targetWidth * scale)), height: Math.max(1, Math.round(targetHeight * scale)),
          });
          for (const colors of new Set([maxColors, 96, 64, 32, 16].filter(count => count <= maxColors))) {
            if (scale === 1 && colors === maxColors) continue;
            const candidate = encodeGifBlob(frames, { maxColors: colors, loopCount });
            if (candidate.size < current.size || candidate.size <= limit) current = candidate;
            if (current.size <= limit) break;
          }
          if (current.size <= limit) break;
          await new Promise(resolve => setTimeout(resolve, 0));
        }
      }
      setOutputSize(current.size);
      setMessage(limit ? current.size <= limit ? "Export meets your size target." :
        "The smallest export is above your target. Try keeping fewer frames or reducing the dimensions." : "GIF exported.");
      download(current, fileName.replace(/\.gif$/i, "") + "-edited.gif");
    } catch {
      setMessage("The GIF could not be exported. Try smaller dimensions or fewer frames.");
    } finally {
      setIsExporting(false);
    }
  }

  async function handleZip() {
    if (!processedFrames.length) return;
    setIsExporting(true);
    setMessage("");
    try {
      const { zipSync } = await import("fflate");
      const entries: Record<string, Uint8Array> = {};
      const canvas = document.createElement("canvas");
      for (const [index, frame] of processedFrames.entries()) {
        canvas.width = frame.imageData.width;
        canvas.height = frame.imageData.height;
        canvas.getContext("2d")!.putImageData(frame.imageData, 0, 0);
        const png = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/png"));
        if (!png) throw new Error("PNG encode failed");
        entries["frame-" + String(index + 1).padStart(4, "0") + ".png"] = new Uint8Array(await png.arrayBuffer());
      }
      download(new Blob([new Uint8Array(zipSync(entries, { level: 0 }))], { type: "application/zip" }),
        fileName.replace(/\.gif$/i, "") + "-frames.zip");
      setMessage(processedFrames.length + " PNG frames exported.");
    } catch {
      setMessage("Unable to prepare the frame archive. Try downloading frames individually.");
    } finally {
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
            onChange={event => {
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
          Edits run in your browser. Your GIF stays on your device. <a href="/privacy/" className="underline underline-offset-2">Privacy details</a>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="preview-bay flex flex-col items-center justify-center rounded-lg border border-slate-200 p-4 checkerboard lg:col-span-7" onDragOver={event=>event.preventDefault()} onDrop={event=>{ event.preventDefault(); const file=event.dataTransfer.files[0]; if(file) void handleFileUpload(file); }}>
          <div className="crop-stage">
            <canvas ref={canvasRef} width={360} height={220} role="img" aria-label={drawingCrop ? "Original GIF frame for crop selection" : "GIF frame preview"}
              className={drawingCrop ? "is-cropping" : undefined}
              onPointerDown={event=>{if(drawingCrop){event.currentTarget.setPointerCapture(event.pointerId);cropStart.current=cropPoint(event);}}}
              onPointerMove={event=>dragCrop(event)}
              onPointerUp={event=>dragCrop(event,true)}
              onPointerCancel={()=>{cropStart.current=null;setCropDraft(null);}}
            />
            {drawingCrop && cropDraft && <div className="crop-overlay" aria-hidden="true" style={{
              left: cropDraft.x / origDimensions.width * 100 + "%", top: cropDraft.y / origDimensions.height * 100 + "%",
              width: cropDraft.width / origDimensions.width * 100 + "%", height: cropDraft.height / origDimensions.height * 100 + "%",
            }} />}
          </div>
          {drawingCrop && <p className="mt-2 rounded bg-white px-2 py-1 text-sm">Drag across the original frame to choose the crop area.</p>}

          <div className="mt-4 flex w-full max-w-md items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2">
            <button
              type="button"
              disabled={!processedFrames.length}
              onClick={() => setIsPlaying(!isPlaying)}
              className="grid size-11 shrink-0 place-items-center rounded text-slate-700 hover:bg-slate-100"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <input
              type="range"
              aria-label="Preview frame"
              aria-valuetext={processedFrames.length ? `Frame ${currentFrameIdx % processedFrames.length + 1} of ${processedFrames.length}` : undefined}
              disabled={!processedFrames.length}
              min={0}
              max={Math.max(0, processedFrames.length - 1)}
              value={currentFrameIdx % Math.max(1, processedFrames.length)}
              onChange={(e) => {
                setIsPlaying(false);
                setCurrentFrameIdx(Number(e.target.value));
              }}
              className="h-1.5 w-full cursor-pointer accent-slate-900"
            />
            <span className="text-xs font-mono text-slate-600">
              {processedFrames.length ? (currentFrameIdx % processedFrames.length) + 1 : 0}/{processedFrames.length}
            </span>
          </div>
          <dl className="preview-stats">
            <div><dt>Canvas</dt><dd>{targetWidth} × {targetHeight}</dd></div>
            <div><dt>Frames</dt><dd>{processedFrames.length}</dd></div>
            <div><dt>Input</dt><dd>{origFileSize === null ? "Sample" : (origFileSize / 1024).toFixed(1) + " KiB"}</dd></div>
            <div><dt>Last export</dt><dd>{outputSize === null ? "—" : (outputSize / 1024).toFixed(1) + " KiB"}</dd></div>
          </dl>
        </div>

        <div className="inspector flex flex-col justify-between space-y-5 lg:col-span-5">
          <div className="space-y-4">
            {(mode === "all" || mode === "compress") && (
              <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <h2 className="text-sm font-semibold text-slate-900">Compression & Presets</h2>
                <div className="preset-grid">
                  {[[10240,128,"Discord attachment","10 MiB"],[128,32,"Slack custom emoji","128 KiB"],[1024,64,"Email","1 MiB"],[5120,96,"X mobile post","5 MiB"]].map(([size,colours,label,unit])=>(
                    <button type="button" key={size} aria-pressed={targetKB===size && maxColors===colours} onClick={()=>{setTargetKB(Number(size));setMaxColors(Number(colours));}}>
                      <strong>{label}</strong><small>{unit} target · {colours} colours</small>
                    </button>
                  ))}
                </div>
                <label className="block text-sm">Target size (KiB)
                  <input type="number" min={0} max={100000} value={targetKB} onChange={event=>setTargetKB(Math.min(100000,Math.max(0,+event.target.value)))} className="numeric" />
                </label>
                <p className="text-xs text-slate-600">Use 0 for manual sizing. A target may reduce colours or dimensions while keeping your frame selection.</p>

                <div>
                  <label htmlFor="gif-colours" className="flex justify-between text-xs font-medium text-slate-700">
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
                  <label htmlFor="gif-frame-reduction" className="block text-xs font-medium text-slate-700">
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

            {(mode === "all" || mode === "resize") && (
              <div>
                <fieldset className="crop-fields">
                  <legend>Crop area (px)</legend>
                  <button type="button" className="crop-toggle" aria-pressed={drawingCrop} onClick={()=>{
                    setDrawingCrop(!drawingCrop);setCropDraft(null);cropStart.current=null;setIsPlaying(false);
                  }}>{drawingCrop ? "Cancel crop selection" : "Draw crop box"}</button>
                  {([["x","Left"],["y","Top"],["width","Crop width"],["height","Crop height"]] as const).map(([key,label])=><label key={key}>{label}<input type="number" className="numeric" value={crop[key]} onChange={event=>changeCrop(key,+event.target.value)} /></label>)}
                </fieldset>
              <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-900">Dimensions (px)</h2>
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
                    <label htmlFor="gif-width" className="block text-xs text-slate-600">Output width</label>
                    <input
                      type="number"
                      id="gif-width"
                      value={targetWidth}
                      onChange={(e) => handleWidthChange(Number(e.target.value))}
                      className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label htmlFor="gif-height" className="block text-xs text-slate-600">Output height</label>
                    <input
                      type="number"
                      id="gif-height"
                      value={targetHeight}
                      onChange={(e) => handleHeightChange(Number(e.target.value))}
                      className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-mono"
                    />
                  </div>
                </div>
              </div>
              </div>
            )}

            {(mode === "all" || mode === "speed") && (
              <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <h2 className="text-sm font-semibold text-slate-900">Speed & Playback</h2>
                <div>
                  <label htmlFor="gif-speed" className="flex justify-between text-xs font-medium text-slate-700">
                    <span>Playback speed</span>
                    <span className="font-mono">{speedMultiplier.toFixed(2)}x</span>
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
                  <label htmlFor="gif-repeat" className="block text-xs font-medium text-slate-700">
                    Repeat count (−1 once, 0 forever)
                  </label>
                  <input
                    type="number"
                    id="gif-repeat"
                    min={-1}
                    max={65535}
                    value={loopCount}
                    onChange={(e) => setLoopCount(Math.max(-1, Math.min(65535, Math.round(Number(e.target.value)))))}
                    className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-mono"
                  />
                </div>
              </div>
            )}

            {(mode === "all" || mode === "transparent") && (
              <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-900">Remove Background Color</h2>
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
                    <label htmlFor="gif-tolerance" className="flex justify-between text-xs text-slate-600">
                      <span>Tolerance</span>
                      <span>{chromaTolerance}</span>
                    </label>
                    <input
                      type="range"
                      id="gif-tolerance"
                      min={5}
                      max={100}
                      value={chromaTolerance}
                      onChange={(e) => setChromaTolerance(Number(e.target.value))}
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
                  Click any frame number below to download that individual frame as a lossless PNG.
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

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={mode === "split" ? handleZip : handleExportGif}
              disabled={isExporting || !processedFrames.length}
              className="flex flex-1 items-center justify-center gap-2 min-h-11 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              {isExporting ? "Preparing download…" : mode === "split" ? "Download all as ZIP" : "Download Edited GIF"}
            </button>
            <button
              type="button"
              onClick={() => {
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
                cropStart.current=null;
                setMaxColors(mode === "compress" ? 64 : 128);
                setCrop({ x: 0, y: 0, width: origDimensions.width, height: origDimensions.height });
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
      <p role="status" className="studio-status">{exceedsPreviewBudget ? "These settings exceed the local preview limit. Reduce the dimensions or keep fewer frames." : message}</p>
    </section>
  );
}
