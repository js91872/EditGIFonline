Cropping an animated GIF means choosing a rectangle that will be visible in every frame. The same rectangle stays fixed even when the subject moves. That’s useful for cutting off a browser toolbar, isolating a reaction or making a square avatar. A good crop leaves enough room for the action at its widest point while removing background that adds nothing to the story.

## Preview the entire motion first

Open the original GIF and pause it. Step through the beginning, middle and end. If there is a cursor, locate the widest part of its movement. If a dropdown opens, inspect the point where it extends furthest. If the clip shows a person turning their head, leave room for that turn and give the frame enough context that the reaction still makes sense.

The cleanest-looking first frame can be misleading. In later frames a caption might appear near the bottom, or a bouncing character might leave the tight area you first selected. Think of the crop as the box that must contain every important position, not a box that needs to closely surround the subject at every moment. A little empty space can make the final loop feel less cramped.

## Pick the crop using the preview

Choose Draw crop box and drag a rectangle on the original preview. When you release, the selected area becomes the crop. If you have a layout spec or plan to apply the same crop repeatedly, enter the left and top offsets, width and height as numbers. Zero left and top start at the top-left corner of the source. An offset of 100 pixels moves that edge inwards by 100 pixels.

The visual and numeric controls are useful for different things. Drawing lets you judge composition quickly. Numbers let you produce a precise region and reproduce it later. When a batch of demonstrations shares the same app window and frame size, note the offsets and dimensions you used. It is easier to keep the series consistent when you can enter the same values instead of guessing by eye.

## Know when cropping and resizing do different jobs

Cropping removes edges of the picture. Resizing scales the pixels that remain. A 480 × 270 frame cropped to a 270 × 270 square keeps the selected central pixels at their original scale until you pick a different output size. Resizing the entire 480 × 270 image directly to a square would distort its aspect ratio unless you deliberately accept stretching.

A good workflow is to draw the crop first, preview the motion, and then choose how large to deliver it. Keep the output ratio locked when you want the cropped area to hold its proportions while resizing. If your output must have different proportions from the original, plan that change with a crop first. That avoids flattening faces or stretching text in a UI walkthrough.

## Worked example: make a square animated icon

Suppose your source is 640 × 360 and the action is close to the centre. The largest square has a 360-pixel side. To center it, subtract 360 from the source width and divide the difference by two. That gives a left offset of 140. Use Top 0, Crop width 360 and Crop height 360. Then set the output to 128 × 128 if you want a small square icon.

Look at the frame where the subject travels furthest across the image. If the crop intersects a hand or edge of a face, shift the selection to the left or right. If shifting would clip another point in the motion, choose a wider aspect ratio when your destination allows it. If the final output must be square, use a different source moment that fits the square. A more generous crop can also leave room for text that appears near an edge.

## Worked example: remove extra space around a screen recording

Imagine a recording that includes the entire application window while only a form on the left is relevant. Draw a rectangle around the form and reserve room for any dropdown or validation message that appears after a click. Keep the section heading if the viewer needs it to find their place in the larger application. If the recording includes a menu bar that helps identify the active tool, consider keeping that context even though it adds size.

After exporting, watch the clip at the dimensions used on the final page. If the text is difficult to read, use a bigger output, crop a smaller area, or replace the GIF with a still when no motion is essential. A tighter crop can be a better first step than resizing the whole recording down. It lets the remaining information occupy more of the finished canvas.

## Account for transparency and edge details

A crop can leave transparent corners or remove them depending on the selected area. If a GIF uses a transparent background, check it against both light and dark surfaces. Thin outlines that were barely visible in the original can become more noticeable when they sit close to the cropped edge. Keep enough padding around a sticker that the shape reads clearly at its final size.

If a GIF needs background colour removal as well, choose a tolerance before committing to a very tight crop. In that way you can still see any remnants of the original backdrop at the edges. The colour removal tool applies a colour match, so it may also remove matching colours inside the subject. Verify the result throughout the animation rather than judging only the first frame.

## Review playback and file size before sharing

Play the cropped GIF from beginning to end. Look for abrupt cutoffs when a hand, cursor or menu moves. Check the frame near the loop junction: a movement that was mostly hidden in the source can become much more obvious after framing tightly. If the transition looks too sudden, use a wider crop or adjust the playback separately.

A crop often helps reduce file size because the output frame contains fewer pixels, but the result depends on the animation and how the source was encoded. Save the crop first, check the measured size, then decide whether to compress it. If a destination permits different aspect ratios, prioritize legibility and an intact subject before chasing a smaller file.

## Fix the common mistakes

If the crop seems stretched, check that the output dimensions preserve the crop ratio. If you see the same unwanted edge after dragging, pause the animation and draw the rectangle again while comparing the exact numbers. Remember that a crop tool selects a fixed region, so it will not follow a moving person or cursor. If the action cannot fit an intended square throughout, choose a wider layout or select a GIF with a more centered subject. The original file remains available on your device, so you can start over without inheriting earlier resizing or colour reductions.

## Save coordinates for repeat jobs

If you regularly crop clips recorded in the same fixed-size window, keep the source resolution and the four crop numbers with the project notes. Reuse them for clips of that same resolution. If the capture size changes, check the geometry again before applying the old coordinates. A rectangle that fit a 960-pixel-wide window may miss the interface area in a 1,280-pixel-wide recording.

For a shared production workflow, include a screenshot of the crop at the widest point in the movement. This gives reviewers a reference if they see a clipped edge in a later clip. When the source layout changes, recheck the offsets against the new boundary and confirm that captions, tooltips and drop-downs are still fully visible after the action.
