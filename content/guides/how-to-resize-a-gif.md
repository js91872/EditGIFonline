Resizing changes the pixel dimensions of an animated GIF while keeping the selected image area. To resize without stretching, preserve the ratio of width to height. If your final dimensions have a different shape, use a crop first or keep the original shape and place it in a layout with space around it. Decide what your destination displays before choosing numbers in the editor.

## Start with the final display size

Find out whether you are resizing for a web page, a presentation, an emoji, or a file that will be viewed directly. Those situations differ. A chat emoji may only need a small output, while a GIF demonstrating a menu or a chart needs enough pixels to preserve small labels. A large animation displayed as a thumbnail may waste space, but reducing it too far can make the full-size view useless.

Open the original, note the dimensions in the workspace and inspect a few frames. In particular, look at the smallest feature people need to identify. A button label, cursor or mouth movement can disappear before the rest of the picture looks visibly degraded. Start with an output that fits the final surface and compare a larger and a smaller version if you are unsure.

## Keep width and height proportional

Turn on Lock ratio. If a 640 × 360 GIF becomes 320 pixels wide, its height should become 180. The width and height have both been reduced by the same factor. With the ratio unlocked, forcing a new height of 320 gives the picture a different shape: circles can become ovals and faces can look stretched.

When you already know the target width, divide it by the source width to get the scale factor. Multiply the source height by that factor and round the result to a whole pixel. For the selected crop, use the crop’s width and height as the source dimensions. If the output frame is already square because you cropped it, selecting an output width of 128 with the ratio locked gives a square 128 × 128 image.

## Choose between crop and resize when the frame shape changes

Say the destination gives you a square slot and the source animation has a wide shape. If you scale it proportionally until it fits, it stays wide. The destination may show leftover space around it. If you use a square crop first, the content outside that square is removed and the output fills the slot. If you resize non-proportionally, the full source stays visible but the content looks stretched.

For a centered subject, cropping often makes the better small icon. For a recording that includes a long line of text, keeping the broad shape can be more useful than filling a square. Preview the first moment and the point where the subject moves furthest. The same fixed crop remains in effect throughout the GIF.

## Worked example: resize a GIF for a help centre

A software recording starts at 960 × 540. The article’s image column is about 480 pixels wide at typical desktop size. A proportional output at 480 × 270 is a sensible test. Open the result at the article’s intended display width and see whether the menu text and click position remain clear. If readers will need a zoomed view, keep a larger original or publish a readable still alongside the animation.

On a phone, a 480-pixel image may be displayed at roughly 340 CSS pixels. That further reduces apparent text size. Check the animation in context if you can, because an editor’s preview may make it look larger than it will appear inside a document. If the file needs a smaller output but the label is already hard to read, crop around the most relevant interaction before resizing again.

## Worked example: prepare a square avatar without distortion

Start with a 480 × 270 GIF, with the main subject centered. Use a 270 × 270 crop at Left 105 and Top 0. Set the output to a small square, such as 128 × 128, if that matches your destination. For a subject near the edge, adjust the left coordinate rather than stretching the whole image. Check the beginning and end because an avatar’s motion may travel farther than the first frame suggests.

Verify the result at avatar size before adding further compression. Tiny icons need a distinct outline. A complex backdrop can obscure the face or shape once it is reduced. If the source contains a flat background, test whether removing that colour helps. If the subject and background share similar colours, avoid aggressive tolerance because it can remove part of the subject.

## Expect some changes at small sizes

Downscaling averages or resamples image detail. Thin lines, tiny lettering and carefully placed individual pixels may soften. A frame with a small highlight can look quite different at 64 × 64. Upscaling also has a limitation: a larger canvas cannot recover details that were never in the source. If you have access to the original high-resolution recording or animation, start there before aiming for a larger GIF.

After encoding, GIF palette changes can introduce a second difference. A smaller output can have fewer visible colours, though the effect depends on the source and export palette. Look for muddy colour near antialiased edges, banding in gradients and legibility in captions. Check a frame near the start and another where the picture changes substantially. Consistency over the whole movement matters more than one perfect still.

## Does reducing dimensions always make a GIF smaller?

No. Fewer pixels generally reduce the amount of image information, but final file size also depends on the frame count, palette and how the input was optimised. A source with efficient partial-frame updates can be smaller than a freshly encoded output. Use the download’s exact size when comparing. A rough ratio of pixel counts tells you the amount of canvas work, not the expected file size.

If the new dimensions look correct and the export meets your destination’s limit, keep it. If the output is still too large, compare a lower palette and an alternative frame selection with the same dimensions. For a tutorial with small text, you may prefer to keep the larger readable dimensions and make a moderate palette change before dropping frames.

## Final check before sharing

Read the output dimensions, then view the new GIF at the final display size and run a complete loop. Make sure the main action is still visible and that a logo or face is not stretched. If a platform specifies dimensions and size, check both before uploading. Keep the original animation as a separate file so that a future export can start from the best available source rather than an already softened version.

## Pick dimensions separately for different uses

A single output size may not serve both an article and an emoji. For a support article, export a wide enough animation to read controls. For chat or an avatar, create a separate derivative with stronger framing and shorter motion. Start each version from the original. A smaller icon made from the source can retain edges that were already softened in a medium-size export. This also lets you make size and quality decisions for each destination instead of forcing one set of dimensions to fit every use.

If you must supply a file with exact dimensions, check the exported canvas rather than the apparent size of the image element in a web browser. A page can display a 640-pixel image at 320 pixels using CSS without changing the downloaded GIF. The destination’s file checks usually use the dimensions inside the file, so use the workspace’s output values and inspect the downloaded image properties before submitting it.
