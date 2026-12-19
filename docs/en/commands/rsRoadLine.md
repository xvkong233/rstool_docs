# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRoadLine: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/8729982c-0d86-54ef-90ff-f629d3a9c477.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/8729982c-0d86-54ef-90ff-f629d3a9c477.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRoadLine · Road Line

> [rsMenu](./rsMenu) → **Site & Terrain** → Road Line

[← Back to command index](/en/commands/)

**Function**: Use the two edges of a road to place lane markings, arrows and crossings. You can also add a median planter and cycle lanes.

**Run**: Enter `rsRoadLine` in the Rhino command line (opens a settings window).

## Panel guide

Choose what to draw under Road and markings. Set widths and spacing under Dimensions. Each pair in the list represents one segment, so you can replace a single mismatched pair.

<ClientShot command file="rsRoadLine-en.png" alt="rsRoadLine · Road Line" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Prepare open road edges or use the output of [rsRoadGenerator](./rsRoadGenerator). Pick both sides of one segment before moving to the next. Use each edge once and press Enter to finish.
2. Choose a mode, driving side and output type. Enter the width of one lane and check the lane count and arrows in the preview.
3. Set the dash pattern and slowdown zone in Dimensions. Refresh the preview, check for crowded markings near the ends and generate.

## Example output

![Lane markings, arrows and crossings in marking mode.](../../assets/rsRoadLine/image1.png)
*Lane markings, arrows and crossings in marking mode.*

![A median planter replaces the centreline.](../../assets/rsRoadLine/image2.png)
*A median planter replaces the centreline.*

![Several edge pairs with median planters and cycle symbols.](../../assets/rsRoadLine/image3.png)
*Several edge pairs with median planters and cycle symbols.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Road mode | Road mode | Option | Markings | Markings, median planter, or planter with cycle lanes | The planter replaces centre markings. Cycle lanes also replace edge markings. |
| Driving side | Driving side | Option | Right | Left or right | Check this if the solid and dashed sides of a mixed line are reversed. |
| Lane width | Lane width | Number | 3.5 m | One lane | Use a single lane width even for a multi-lane road. |
| Line width / double gap | Line width / double gap | Number | 0.15 / 0.15 m | Dimensions | Sets the painted width and the clear space between stripes. |
| Dash / gap | Dash / gap | Number | 2 / 4 m | Dimensions | The default pattern repeats every 6 m. |
| Slowdown markings | Slowdown markings | Option | Off | Longitudinal blocks or transverse bars | Default zone length is 20 m with 3 m spacing. Short segments may be skipped. |

**Output**: Creates mesh objects by default, with NURBS available as an alternative.

**Notes**: If you only have a centreline, create the road surface and edges first. For multiple roads, edges 1 and 2 form the first pair, edges 3 and 4 the second, and so on.
