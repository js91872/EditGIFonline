import assert from "node:assert/strict";
import { chromium } from "playwright";
import gifenc from "gifenc";
const { GIFEncoder } = gifenc;
import gifuct from "gifuct-js";
const { parseGIF, decompressFrames } = gifuct;
import { unzipSync } from "fflate";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { resolve, extname } from "node:path";
const root = resolve("out");
const mime = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".json": "application/json",
  ".woff2": "font/woff2",
};
const server = createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url, "http://localhost").pathname;
    let file = resolve(root, "." + pathname);
    if (pathname.endsWith("/")) file = resolve(file, "index.html");
    if (!file.startsWith(root + "/")) throw Error("invalid path");
    res.setHeader(
      "Content-Type",
      mime[extname(file)] || "application/octet-stream",
    );
    res.end(await readFile(file));
  } catch {
    res.statusCode = 404;
    res.end("Not found");
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = "http://127.0.0.1:" + server.address().port;
let browser;
try {
  browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROMIUM_PATH,
  });
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();
  const errors = [],
    outbound = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await context.route("**/*", async (route) => {
    const req = route.request();
    if (
      !req.url().startsWith(base + "/") ||
      !["GET", "HEAD"].includes(req.method())
    ) {
      outbound.push(req.method() + " " + req.url());
      await route.abort();
    } else await route.continue();
  });
  const encoder = GIFEncoder();
  const palette = [
    [241, 245, 249],
    [0, 0, 255],
    [255, 0, 0],
    [0, 0, 0],
  ];
  for (let i = 0; i < 3; i++) {
    const pixels = new Uint8Array(16 * 12);
    pixels[20 + i] = i === 1 ? 2 : 1;
    encoder.writeFrame(pixels, 16, 12, { palette, delay: 100, repeat: 0 });
  }
  encoder.finish();
  const fixture = Buffer.from(encoder.bytes());
  async function open(path) {
    await page.goto(base + path);
    await page
      .locator("input[type=file]")
      .setInputFiles({
        name: "test.gif",
        mimeType: "image/gif",
        buffer: fixture,
      });
    await page.waitForFunction(
      () =>
        document.querySelector(".gif-file-name")?.textContent === "test.gif",
    );
    await page.waitForFunction(
      () => document.querySelector("canvas")?.width === 16,
    );
  }
  async function download(name) {
    const promise = page.waitForEvent("download");
    await page.getByRole("button", { name, exact: true }).click();
    const file = await promise;
    assert.equal(await file.failure(), null);
    return readFile(await file.path());
  }
  function decode(bytes) {
    const gif = parseGIF(
      bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
    );
    return { gif, frames: decompressFrames(gif, true) };
  }
  await open("/");
  assert.equal(decode(await download("Download Edited GIF")).frames.length, 3);
  const action = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const result = async () => decode(await download("Download Edited GIF"));
  await open("/rotate-gif/");
  await action("90°");
  const turned = await result();
  assert.deepEqual([turned.gif.lsd.width, turned.gif.lsd.height], [12, 16]);
  assert(turned.frames[0].patch[(4 * 12 + 10) * 4] < 30);
  await page.getByLabel("Flip horizontally").check();
  assert((await result()).frames[0].patch[(4 * 12 + 1) * 4] < 30);
  await action("Undo");
  assert.equal(await page.getByLabel("Flip horizontally").isChecked(), false);
  await action("Redo");
  assert.equal(await page.getByLabel("Flip horizontally").isChecked(), true);
  await open("/remove-gif-frames/");
  await action("Skip frame 2");
  assert.equal((await result()).frames.length, 2);
  await action("Restore skipped frames");
  assert.equal((await result()).frames.length, 3);
  await open("/trim-gif/");
  await page.getByLabel("Start frame", { exact: true }).press("ArrowRight");
  const clipped = await result();
  assert.deepEqual(
    clipped.frames.map((f) => f.delay),
    [100, 100],
  );
  assert(clipped.frames[0].patch[21 * 4 + 1] < 35);
  await page.setViewportSize({ width: 375, height: 720 });
  await open("/add-text-to-gif/");
  await page.getByLabel("Text on every frame").fill("Hi");
  await page.getByLabel("Size ·").press("End");
  await page.getByLabel("Text colour").fill("#000000");
  assert(
    (await result()).frames.every((f) =>
      f.patch.some((v, i) => i > 96 * 4 && i % 4 === 0 && v < 100),
    ),
  );
  await action("Rotate & flip");
  await action("90°");
  assert.equal((await result()).gif.lsd.width, 12);
  await page.setViewportSize({ width: 1280, height: 800 });
  const motion = GIFEncoder();
  for (let i = 0; i < 3; i++)
    motion.writeFrame(new Uint8Array(192).fill(i + 1), 16, 12, {
      palette,
      delay: [60, 140, 300][i],
      dispose: i + 1,
    });
  motion.finish();
  await page.goto(base + "/");
  await page
    .locator("input[type=file]")
    .setInputFiles({
      name: "motion.gif",
      mimeType: "image/gif",
      buffer: Buffer.from(motion.bytes()),
    });
  await page.getByText("motion.gif", { exact: true }).waitFor();
  assert.deepEqual(
    (await result()).frames.map((f) => f.delay),
    [60, 140, 300],
  );
  await page
    .locator("input[type=file]")
    .setInputFiles({
      name: "huge.gif",
      mimeType: "image/gif",
      buffer: Buffer.alloc(32 * 1024 * 1024 + 1),
    });
  await page.getByText("Choose a GIF under 32 MiB.").waitFor();
  for (const [, url] of (await readFile("out/sitemap.xml", "utf8")).matchAll(
    /<loc>(.*?)<\/loc>/g,
  )) {
    const response = await fetch(base + new URL(url).pathname);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert(!html.includes('content="noindex'));
    for (const [, schema] of html.matchAll(
      /<script type="application\/ld\+json">(.*?)<\/script>/g,
    ))
      JSON.parse(schema);
  }
  const large = GIFEncoder();
  for (let i = 0; i < 48; i++)
    large.writeFrame(new Uint8Array(640 * 480).fill(i % 3), 640, 480, {
      palette,
      delay: 60,
      repeat: 0,
    });
  large.finish();
  await page
    .locator("input[type=file]")
    .setInputFiles({
      name: "large.gif",
      mimeType: "image/gif",
      buffer: Buffer.from(large.bytes()),
    });
  await page.getByText("large.gif", { exact: true }).waitFor();
  await action("Download Edited GIF");
  await action("Cancel");
  await page.getByText("Export cancelled.").waitFor();
  assert.equal((await result()).frames.length, 48);
  await open("/compress-gif/");
  await page.getByLabel("Target size (KiB)").fill("1");
  const compressed = await download("Download Edited GIF");
  assert(compressed.length <= 1024);
  assert.equal(decode(compressed).frames.length, 3);
  await open("/crop-resize-gif/");
  await page.getByLabel("Lock ratio").uncheck();
  await page.getByLabel("Output width").fill("8");
  await page.getByLabel("Output height").fill("6");
  const resized = decode(await download("Download Edited GIF"));
  assert.equal(resized.gif.lsd.width, 8);
  assert.equal(resized.gif.lsd.height, 6);
  await open("/gif-speed-loop/");
  await page.getByLabel("Reverse frames").check();
  await page.locator("#gif-speed").focus();
  await page.locator("#gif-speed").press("Home");
  for (let i = 0; i < 7; i++)
    await page.locator("#gif-speed").press("ArrowRight");
  await page.getByLabel("Loop mode").selectOption("1");
  await page.locator("#gif-repeat").fill("2");
  const speed = decode(await download("Download Edited GIF"));
  assert.equal(speed.frames.length, 3);
  assert(speed.frames.every((f) => f.delay === 50));
  assert(speed.frames[0].patch[22 * 4 + 2] > 200);
  const loop = speed.gif.frames.find(
    (f) => f.application?.id === "NETSCAPE2.0",
  );
  assert(loop);
  assert.equal(loop.application.blocks[1], 2);
  await open("/transparent-gif/");
  const transparent = decode(await download("Download Edited GIF"));
  assert.equal(transparent.frames[0].patch[3], 0);
  assert.equal(transparent.frames[0].patch[20 * 4 + 3], 255);
  await open("/split-gif-frames/");
  const png = await download("PNG #1");
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  const zip = unzipSync(await download("Download all as ZIP"));
  assert.equal(Object.keys(zip).length, 3);
  for (const bytes of Object.values(zip))
    assert.equal(
      Buffer.from(bytes).subarray(0, 8).toString("hex"),
      "89504e470d0a1a0a",
    );
  await page
    .locator("input[type=file]")
    .setInputFiles({
      name: "invalid.gif",
      mimeType: "image/gif",
      buffer: Buffer.from("not a gif"),
    });
  await page
    .getByRole("status")
    .filter({ hasText: "This file is not a GIF." })
    .waitFor();
  for (const width of [320, 360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base + "/");
    const layout = await page.evaluate(() => {
      const cards = [...document.querySelectorAll(".tool-glass-card")].map(
        (e) => e.getBoundingClientRect().toJSON(),
      );
      const scenes = [
        ...document.querySelectorAll(".tool-glass-card .art-scene"),
      ].map((e) => e.getBoundingClientRect().toJSON());
      const framesFit = [
        ...document.querySelectorAll(".tool-glass-card .art-mini-frame"),
      ].every((e) => {
        const frame = e.getBoundingClientRect();
        const side = e.closest(".art-side").getBoundingClientRect();
        return frame.left >= side.left - 1 && frame.right <= side.right + 1;
      });
      return {
        cards,
        scenes,
        framesFit,
        overflow: document.documentElement.scrollWidth > innerWidth,
      };
    });
    assert(!layout.overflow, "Page overflows at " + width);
    if (width <= 720) {
      assert(
        layout.cards.every(
          (c, i) => i === 0 || c.top >= layout.cards[i - 1].bottom - 1,
        ),
        "Cards not vertically stacked",
      );
      assert(
        layout.cards.every((c) => c.width > c.height),
        "Cards not horizontal",
      );
      assert(
        layout.scenes.every(
          ({ width, height }) => Math.abs(width - (height * 4) / 3) < 1,
        ),
        "Card illustrations lose their proportions",
      );
      assert(layout.framesFit, "Frame sequence overflows its illustration");
    }
  }
  assert.deepEqual(errors, [], "Browser errors");
  assert.deepEqual(outbound, [], "Unexpected network traffic");
  console.log(
    "All ten editor pages, invalid-file handling, local-only requests and responsive checks passed.",
  );
} finally {
  await browser?.close();
  await new Promise((r) => server.close(r));
}
