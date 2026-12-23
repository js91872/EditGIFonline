import { GifWorkspace } from "@/components/GifWorkspace";
import { ToolSchema } from "@/components/ToolSchema";
import { pageMetadata } from "@/lib/page-metadata";

const description =
  "Turn a sideways animation by 90°, 180° or 270°. Mirror it horizontally or flip it vertically after rotation.";
export const metadata = pageMetadata(
  "/rotate-gif/",
  "Rotate or Flip a GIF",
  description,
);
export default function Tool() {
  return (
    <>
      <ToolSchema
        path="/rotate-gif/"
        title="Rotate or Flip a GIF"
        description={description}
      />
      <h1 className="text-3xl font-bold">Rotate or Flip a GIF</h1>
      <p className="mt-2 mb-5 text-slate-600">{description}</p>
      <GifWorkspace mode="rotate" />
      <section className="mt-6 rounded-xl bg-white p-6">
        <h2 className="text-xl font-bold">Try it with the sample</h2>
        <p className="my-3">
          Turn the 360 × 220 sample by 90°. The canvas becomes 220 × 360.
          Compare the corners to make sure the full picture survives.
        </p>
        <a
          className="text-blue-800 underline"
          href="/guides/how-to-rotate-a-gif/"
        >
          How to Rotate a Sideways GIF Without Stretching It
        </a>
      </section>
    </>
  );
}
