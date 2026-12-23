import { GifWorkspace } from "@/components/GifWorkspace";
import { ToolSchema } from "@/components/ToolSchema";
import { pageMetadata } from "@/lib/page-metadata";

const description =
  "Move the start and end handles to keep a continuous clip. See the source time and frame number at each cut.";
export const metadata = pageMetadata(
  "/trim-gif/",
  "Trim a GIF Online",
  description,
);
export default function Tool() {
  return (
    <>
      <ToolSchema
        path="/trim-gif/"
        title="Trim a GIF Online"
        description={description}
      />
      <h1 className="text-3xl font-bold">Trim a GIF Online</h1>
      <p className="mt-2 mb-5 text-slate-600">{description}</p>
      <GifWorkspace mode="trim" />
      <section className="mt-6 rounded-xl bg-white p-6">
        <h2 className="text-xl font-bold">Try it with the sample</h2>
        <p className="my-3">
          Keep frames 4 through 15 of the sample. The original 1.08 seconds
          become 0.72 seconds at normal speed. Watch the jump from frame 15 back
          to frame 4.
        </p>
        <a
          className="text-blue-800 underline"
          href="/guides/how-to-trim-a-gif/"
        >
          How to Trim a GIF and Find a Clean Loop Point
        </a>
      </section>
    </>
  );
}
