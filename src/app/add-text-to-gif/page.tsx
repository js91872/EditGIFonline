import { GifWorkspace } from "@/components/GifWorkspace";
import { ToolSchema } from "@/components/ToolSchema";
import { pageMetadata } from "@/lib/page-metadata";

const description =
  "Write a caption on every frame. Adjust its size, colour and vertical position while the animation plays.";
export const metadata = pageMetadata(
  "/add-text-to-gif/",
  "Add Text to a GIF",
  description,
);
export default function Tool() {
  return (
    <>
      <ToolSchema
        path="/add-text-to-gif/"
        title="Add Text to a GIF"
        description={description}
      />
      <h1 className="text-3xl font-bold">Add Text to a GIF</h1>
      <p className="mt-2 mb-5 text-slate-600">{description}</p>
      <GifWorkspace mode="text" />
      <section className="mt-6 rounded-xl bg-white p-6">
        <h2 className="text-xl font-bold">Try it with the sample</h2>
        <p className="my-3">
          Try a white caption with a dark outline on the Sunrise sample. Move it
          below the sun, then check it at the size your reader will see.
        </p>
        <a
          className="text-blue-800 underline"
          href="/guides/how-to-caption-a-gif/"
        >
          How to Keep GIF Captions Readable on a Moving Background
        </a>
      </section>
    </>
  );
}
