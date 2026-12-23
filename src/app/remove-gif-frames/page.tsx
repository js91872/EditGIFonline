import { GifWorkspace } from "@/components/GifWorkspace";
import { ToolSchema } from "@/components/ToolSchema";
import { pageMetadata } from "@/lib/page-metadata";

const description =
  "Skip individual frames anywhere in the animation. Restore a frame with a second click and check the remaining motion.";
export const metadata = pageMetadata(
  "/remove-gif-frames/",
  "Remove Frames from a GIF",
  description,
);
export default function Tool() {
  return (
    <>
      <ToolSchema
        path="/remove-gif-frames/"
        title="Remove Frames from a GIF"
        description={description}
      />
      <h1 className="text-3xl font-bold">Remove Frames from a GIF</h1>
      <p className="mt-2 mb-5 text-slate-600">{description}</p>
      <GifWorkspace mode="frames" />
      <section className="mt-6 rounded-xl bg-white p-6">
        <h2 className="text-xl font-bold">Try it with the sample</h2>
        <p className="my-3">
          Skip frame 9 of the 18-frame sample. At normal speed this removes 60
          milliseconds. Watch the join between frames 8 and 10 before saving.
        </p>
        <a
          className="text-blue-800 underline"
          href="/guides/how-to-delete-gif-frames/"
        >
          How to Remove a Flash or Duplicate Frame from a GIF
        </a>
      </section>
    </>
  );
}
