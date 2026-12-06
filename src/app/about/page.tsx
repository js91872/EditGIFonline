import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/about/", "About", "Meet Jaspal Singh, the creator of Edit GIF Online, and learn why he built a browser-based GIF editor.");

export default function AboutPage() {
  return <article className="trust">
    <h1>About Edit GIF Online</h1>
    <p>I’m Jaspal Singh, the creator of Edit GIF Online. I have more than 20 years of experience in technical publications, with extensive hands-on experience editing images and videos and working with PDF files.</p>
    <h2>Why I built this site</h2>
    <p>In technical publishing, small edits come up all the time. A screen recording needs to be cropped, an animation is too large to share, or a guide needs one clear frame from a demonstration. I built Edit GIF Online to make those jobs easier and let you check the result before saving it.</p>
    <h2>What you can do</h2>
    <p><a href="/compress-gif/">Compress a GIF</a> to a file-size target, <a href="/crop-resize-gif/">crop or resize it</a> to specific dimensions, <a href="/gif-speed-loop/">adjust its playback</a>, or <a href="/split-gif-frames/">extract frames</a> individually or in a ZIP archive. Try the built-in sample to get a feel for each tool before opening your own file.</p>
    <h2>How your files are handled</h2>
    <p>The editor processes GIFs in your browser and saves the result as a separate download. Your original file stays intact. For details, read the <a href="/privacy/">Privacy Policy</a>. If a tool could work better for you, <a href="/contact/">tell me what you were trying to do</a>.</p>
  </article>;
}
