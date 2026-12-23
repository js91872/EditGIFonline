import { notFound } from "next/navigation";
import Link from "next/link";
import { guides, readGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return guides.map(({slug}) => ({slug})); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({params}: Props) {
  const { slug } = await params;
  const guide = guides.find(entry => entry.slug === slug);
  if (!guide) notFound();
  return pageMetadata("/guides/" + slug + "/", guide.title, guide.description, `/guides/${guide.art}-example.webp`);
}

const artCaptions: Record<string,[string,string]> = {
  workflow: ["Three frames from an original animated sample show a moving subject.", "Illustrated workflow from opening a file through preview to final export."],
  compression: ["The same sample rendered at full size and at a smaller resolution with fewer colours.", "Diagram of four ways to reduce GIF size: crop, scale, palette and frame count."],
  discord: ["Original sample previewed as a larger chat attachment and as a small square icon.", "Diagram showing how to choose a target for a chat attachment or custom emoji."],
  text: ["A single caption sits above the hills on the right.", "Compare the top and bottom positions against different backgrounds."],
  trim: ["A strip of six frames with the outer two marked for trimming.", "Frames 4 through 15 span 0.18 to 0.90 seconds in the sample."],
  frames: ["Removing the bright third frame leaves the motion on either side intact.", "The source numbers stay fixed even when preview numbers change."],
  rotate: ["The same landscape before and after a clockwise quarter turn.", "A horizontal flip swaps left and right while keeping the sky above the hills."],
  crop: ["A marked source frame and the matching crop made from that same image.", "Diagram showing left and top offsets and crop width and height."],
  resize: ["One sample image shown at two different pixel dimensions with the same proportions.", "Diagram showing how a 2:1 image keeps its proportions when reduced by half."],
  speed: ["Consecutive frames from the sample, with the same visual movement at two playback speeds.", "Diagram of the same frame sequence with 100 ms and 50 ms delays."],
  reverse: ["Three consecutive sample positions shown forward and then in reverse.", "Diagram comparing a reversed sequence with a forward-and-back boomerang."],
  loop: ["The beginning and end frames of a loop that returns toward its starting position.", "Diagram distinguishing play once, infinite repetition and a fixed repeat count."],
  transparent: ["An original frame on a solid background and the result after removing that background.", "Diagram comparing solid pixels with transparent pixels over a checkerboard."],
  split: ["Three actual PNG frames extracted from the original sample animation.", "Diagram showing a single animation split into numbered still images."],
};

const references: Partial<Record<string, [string, string][]>> = {
  discord: [
    ["Discord File Attachments FAQ","https://support.discord.com/hc/en-us/articles/25444343291031-File-Attachments-FAQ"],
    ["Discord Custom Emojis help","https://support.discord.com/hc/en-us/articles/360036479811-Custom-Emojis"],
  ],
  speed: [["GIF89a specification","https://giflib.sourceforge.net/gifstandard/GIF89a.html"]],
  loop: [["GIF89a specification","https://giflib.sourceforge.net/gifstandard/GIF89a.html"]],
  text: [["W3C guidance on text contrast","https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"]],
  trim: [["GIF89a specification — Graphic Control Extension","https://www.w3.org/Graphics/GIF/spec-gif89a.txt"]],
  frames: [["GIF89a specification — frame disposal and timing","https://www.w3.org/Graphics/GIF/spec-gif89a.txt"]],
  rotate: [["MDN Canvas rotation and axes","https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/rotate"]],
  transparent: [["MDN image format guide","https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types"]],
  split: [["GIF89a specification","https://giflib.sourceforge.net/gifstandard/GIF89a.html"]],
};

export default async function GuidePage({params}: Props) {
  const {slug} = await params;
  const guide = guides.find(entry => entry.slug === slug);
  if (!guide) notFound();
  const sections = readGuide(guide);
  const [picture, diagram] = artCaptions[guide.art];
  const url = SITE_URL + "/guides/" + slug + "/";
  const image = "/guides/" + guide.art;
  const schema = {
    "@context":"https://schema.org", "@type":"Article", headline:guide.title, description:guide.description,
    url, mainEntityOfPage:url, image:SITE_URL + image + "-example.webp",
    publisher:{"@type":"Organization", name:"Edit GIF Online", url:SITE_URL},
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: "GIF guides", item: SITE_URL + "/guides/" },
      { "@type": "ListItem", position: 3, name: guide.title, item: url },
    ],
  };
  return <article className="guide-article">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify([schema, breadcrumbs]).replaceAll("<","\\u003c")}}/>
    <nav aria-label="Breadcrumb" className="guide-crumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/guides/">GIF guides</Link></nav>
    <h1>{guide.title}</h1>
    <p className="guide-summary">{guide.description}</p>
    <Link className="choose-gif-button guide-cta" href={guide.tool}>{guide.label}</Link>
    <figure>
      <img src={image + "-example.webp"} alt={picture} width={960} height={460} decoding="async" />
      <figcaption>{picture}</figcaption>
    </figure>
    {sections.map((section,index) => section.heading
      ? <h2 key={index}>{section.heading}</h2>
      : <div key={index}><p>{section.paragraph}</p>{index === 3 && <figure>
        <img src={image + "-diagram.webp"} alt={diagram} width={960} height={360} loading="lazy" />
        <figcaption>{diagram}</figcaption>
      </figure>}</div>)}
    {references[guide.art] && <section aria-label="References">
      <h2>References</h2><ul>{references[guide.art]!.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
    </section>}
    <aside className="guide-related"><h2>Keep editing</h2><Link href={guide.tool}>{guide.label}</Link><Link href="/guides/">Browse all GIF guides</Link></aside>
  </article>;
}

