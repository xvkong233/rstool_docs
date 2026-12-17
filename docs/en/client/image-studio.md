# Image Studio

Is the building too dark while the sky looks right? Image Studio lets you adjust them separately. You can also combine a Rhino view, a background, and labels into a presentation image.

Choose **Creative Tools → Image Studio** in the client, or run `rsImageStudio` in Rhino. You can work on local pictures independently. Connect Rhino to capture a viewport.

## Using the interface

Click a number to explore the workspace. To follow along, open **Tutorial samples → 01 Layers & masks** in the top toolbar. Your edits leave the original sample intact.

<ClientShot file="image-studio-en.jpg" alt="Image Studio showing the drawing tools, a waterfront building, and the Layers panel with a mask" caption="Select a number to explore the interface. Enlarge the original to see the two thumbnails on the right." />

## Try a tutorial

### Keep the tint on the roof and restore the sky

1. In **Layers**, toggle the eye next to **Tone · Multiply** to see what the tint adds. Turn it back on.
2. Select the **black-and-white thumbnail** on the right of that row. Press `B` for Brush, set the foreground to black, and lower the hardness. Brush gently over the sky to reveal its original color.
3. If you brush over the roof, change the foreground to white and paint the tint back in. Use gray for partial coverage where branches meet the sky.
4. Click the layer content thumbnail to leave mask editing. Change **Multiply** to **Soft Light**, lower opacity from the sample’s 82% to 50%, and toggle the eye to compare.

If you see black paint on the picture, undo with `Ctrl + Z` and select the mask thumbnail again. Painting on the content thumbnail applies color directly.

### Common retouching tasks

| Goal | Technique |
| --- | --- |
| Follow a roof outline | Press `L` for Polygonal Lasso. Click each corner and double-click or press `Enter` to close. Add a layer mask to use the selection as its starting area. |
| Select the sky | Press `W` for Magic Wand. Lower the tolerance if it selects too much. Enable Contiguous to avoid picking up isolated windows of a similar color. Hold `Shift` to add or `Alt` to subtract. |
| Brighten a shaded facade | In Adjustments, add a **Curves Adjustment Layer** and lift the middle of the curve slightly. This affects layers underneath. Use a mask to restrict the effect to the facade. Choose **Levels** for black point, white point, and midtones. |
| Remove clutter from paving | Open **02 Selection & retouch**. Press `S` for Clone Stamp, hold `Alt` and click clean paving to sample it. Release the key and use short strokes over the clutter. Sample again near joints to keep the lines aligned. |

## Open and edit your own images

1. Choose **Open Image** to open an image in its own tab. Some PSD effects and layer types are simplified on import. To resume a project, choose **Open Project** and select a `.rsimage` file, or use **Open recent file**.
2. To add a picture as a new layer, select **Keep Canvas** or **Match Image** before clicking **Import Image**. Keep Canvas fits and centers the picture on the current canvas. Match Image resizes the canvas to the picture.
3. Keep the base, text, and annotations on separate layers. Lock the base and drag layer rows to change the stacking order. Hold `Alt` and drag a mask thumbnail to another layer to copy the same crop.
4. Press `Ctrl + S` to save the layered `.rsimage` project. Export a PNG, JPEG, or WebP to share a finished picture.

## Add a Rhino capture as a layer

Select the correct Rhino instance and document at the top of the client, then set up the view in Rhino. Click **Capture Rhino** in Image Studio and choose a scale or enter a custom resolution. The capture is added to the current project. Choose **Transparent Background** to remove the viewport background.

If the capture shows the wrong content, check the connected document and active Rhino viewport. When editing slows down, try a smaller image or capture. Editing and recovery may slow down above 4096 px on the longest canvas edge. The maximum image edge is 8192 px.

## Place a rendering in a booklet

Choose **Send to Layout Studio** and save the project when prompted. New artwork appears in the center of the current page in [Layout Studio](./layout-studio). If you opened the image from a booklet, you can send the edited version back to its original frame.

[Back to client tools](/en/client/) · [rsImageStudio command](/en/commands/rsImageStudio)
