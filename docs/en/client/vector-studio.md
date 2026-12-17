# Vector Studio

For a site diagram, put Rhino linework on the bottom layer and draw routes, entrances, and site hatches above it. If an entrance moves later, edit the path nodes to update the route.

Choose **Creative Tools → Vector Studio** in the client, or run `rsVectorStudio` in Rhino. You can edit SVGs independently. Connect Rhino and select the target document to exchange viewport images, curves, textures, or artboard bounds.

## Using the interface

Open **Tutorial samples → 01 Architectural analysis**. Select a number to locate the controls used in the route exercise.

<ClientShot file="vector-studio-en.jpg" alt="Vector Studio with the Analysis toolbar, the blue dashed path, and the Properties and Layers panels" caption="The upper left shows the finished plan. The dashed line below it runs from the road to the purple entrance." />

## Start with an example

### Add an arrowhead to the dashed path

1. Under **Layers**, toggle the eye beside **02 Routes and annotations** to see the base plan alone, then turn it back on. Lock **01 Site plan** to keep the outlines in place.
2. Activate **03 Route exercise**. Use the pointer on the left to select the blue dashed path below the plan. Make sure you select the line itself after choosing the layer.
3. In the **Analysis** toolbar, choose a triangular arrowhead, set the head width, and click **Convert paths to arrows**. Check that the arrow points to the purple entrance.
4. Under **Properties → Appearance**, set the stroke color and width. Choose **Dash** for a pedestrian path. Zoom in on bends and adjust the dash lengths and gaps if they look crowded.

### Choose a tool for your site plan

| What to show | How to draw it |
| --- | --- |
| Entrance or two-way access | Choose **Straight arrow** or **Double-ended arrow** and drag from start to finish. |
| A route around a building | Drag with **Curved arrow**. Increase smoothing for a steadier line. For precise corners, draw with the Path tool first, then convert the path to an arrow. |
| Pedestrians spreading out from an entrance | Use **Arrow brush** and set the thin and thick widths. For existing Rhino curves, select them and choose **Apply arrow brush to paths**. You can change the widths later. |
| Paving and planting | Unlock the plan and select a closed boundary. Pick a hatch such as diagonal lines or concrete, set scale, angle, color, and line width, then click **Apply pattern fill**. Open paths, images, and arrow brush strokes cannot take a pattern fill. |

Open **Tutorial samples → 02 Vector shape lab** to try subtraction, rounded corners, and transparent gradients.

## Edit and save a drawing

1. Choose **Open** to select an SVG or Illustrator file, or use **Open recent file** to resume work. If an `.ai` file fails to open, save a copy in Illustrator with **Create PDF Compatible File** enabled. Complex effects may appear as images.
2. Use **Import asset** to add artwork to the current artboard. Search **Icon library** for editable symbols. Lock the reference layer, draw circulation routes with the Arrow Brush, and adjust the stroke and opacity.
3. Join adjacent lots with **Union**. To cut out a courtyard, place its outline above the site, select both closed shapes, and choose **Subtract Top**. **Intersect** keeps only the overlap. **Exclude** removes just the overlap.
4. Press `Ctrl + S` to save the SVG with editable paths, layers, and fills. To share a preview, choose a format and DPI, then **Export Image**. For an overlay, choose PNG with a transparent background.
5. Use **Send to Layout Studio** to place the SVG as a linked graphic in [Layout Studio](./layout-studio). When a route changes, update the link to keep the original frame.

## Rhino exchange

Select the correct Rhino instance and document at the top of the client first.

| Control | What it does |
| --- | --- |
| **Capture View** | Imports the current Rhino viewport as a reference image. You can set a custom resolution and choose a transparent background. |
| **Import View Curves** | Select curves in Rhino when prompted and press Enter to project them onto the artboard using the current view. |
| **Import Rhino** | Converts the selected Rhino curves to editable vector paths. |
| **Sync Canvas to Rhino** | Set the artboard size and follow the prompt to place it in Rhino. This sets the location and scale for later transfers. |
| **Import Textures** | Sync the artboard first, then pick objects or faces in Rhino. Press Enter with nothing selected to import visible textures on the same plane within the artboard bounds, cropped to their face boundaries. |
| **Send to Rhino** | Sends the selected curves and images to Rhino. If nothing is selected, confirm before sending all visible curves and images that can be converted. |

To overlay linework on a capture, select that Rhino capture on the artboard, keep the camera in Rhino unchanged, and choose **Import View Curves**. For a whole building, generate the hidden-line drawing in Rhino first, then import the resulting curves.

## Tutorial video

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=117089180325416&bvid=BV1yhgW6vEkV&cid=40884506417&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RSTool Vector Studio tutorial"></iframe>

The video may show an earlier interface. Follow the buttons and menus in the current client. [Watch on Bilibili](https://www.bilibili.com/video/BV1yhgW6vEkV/)

[Back to client tools](/en/client/) · [rsVectorStudio command](/en/commands/rsVectorStudio)
