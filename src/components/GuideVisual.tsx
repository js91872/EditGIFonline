export type GuideKind = "studio" | "compress" | "crop" | "speed" | "transparent" | "split";

const visuals: Record<GuideKind, { title: string; caption: string; left: string; right: string }> = {
  studio: { title: "Edit one animation, frame by frame", caption: "Preview the frames in your browser, then save a separate copy of the edited GIF.", left: "Source frames", right: "Edited GIF" },
  compress: { title: "Adjust the palette before reducing the canvas", caption: "Illustration: a smaller palette can simplify a GIF. Compare the actual export size and check fine details after compression.", left: "More colours", right: "Fewer colours" },
  crop: { title: "One crop box across the animation", caption: "Illustration: the crop rectangle selects the same region of each frame. The output dimensions determine how large that region appears.", left: "Crop selection", right: "Cropped frame" },
  speed: { title: "Same frames, shorter delays", caption: "Illustration: a 2× speed setting changes 100 ms per frame to 50 ms before any playback limits imposed by the viewer.", left: "1× speed", right: "2× speed" },
  transparent: { title: "Remove a flat background colour", caption: "Illustration: the checkerboard marks transparent pixels. Colours in the subject that match the background can also disappear.", left: "Solid background", right: "Transparent pixels" },
  split: { title: "Save complete frames", caption: "Illustration: each exported PNG is a complete still. Download the numbered frames individually or in one ZIP.", left: "Animated GIF", right: "PNG sequence" },
};

function Art({ kind, output }: { kind: GuideKind; output: boolean }) {
  if (kind === "speed") {
    return <div className={output ? "art-timeline art-timeline-fast" : "art-timeline"}>
      {[1, 2, 3].map(frame => <div key={frame} className="art-tick"><span>{frame}</span><small>{output ? "50 ms" : "100 ms"}</small></div>)}
    </div>;
  }
  if (kind === "compress") {
    return <div className={output ? "art-palette art-palette-reduced" : "art-palette"}>
      {Array.from({ length: output ? 4 : 12 }, (_, index) => <i key={index} style={{ backgroundColor: `hsl(${205 + index * (output ? 16 : 5)} 74% ${33 + index * (output ? 15 : 4)}%)` }} />)}
    </div>;
  }
  if (kind === "split" || kind === "studio") {
    return output && kind === "split"
      ? <div className="art-frames">{[1, 2, 3].map((frame) => <span className="art-mini-frame" key={frame}><i/><small>0{frame}</small></span>)}</div>
      : <div className="art-stack"><span/><span/><span><i/></span></div>;
  }
  return <div className={`art-scene${output && kind === "transparent" ? " art-checkers" : ""}${output && kind === "crop" ? " art-cropped" : ""}`}>
    <i className="art-sun"/><i className="art-hill"/>
    {kind === "crop" && !output && <i className="art-crop-box"/>}
  </div>;
}

export function GuideVisual({ kind, compact = false }: { kind: GuideKind; compact?: boolean }) {
  const visual = visuals[kind];
  const art = <div className="guide-art" aria-hidden="true">
    <div className="art-side"><Art kind={kind} output={false}/>{!compact && <span>{visual.left}</span>}</div>
    <div className="art-divider"/>
    <div className="art-side"><Art kind={kind} output/>{!compact && <span>{visual.right}</span>}</div>
  </div>;
  if (compact) return art;
  return <figure className="guide-figure">
    <strong>{visual.title}</strong>
    {art}
    <figcaption>{visual.caption}</figcaption>
  </figure>;
}
