# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRoadGenerator: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9e6948cf-842c-5c6f-86d9-1fadd899a93b.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9e6948cf-842c-5c6f-86d9-1fadd899a93b.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRoadGenerator · Road Generator

> [rsMenu](./rsMenu) → **Site & Terrain** → Road Generator

[← Back to command index](/en/commands/)

**Function**: Give each class of road a width and build a flat road network with junctions and paired edges. A single centreline works too.

**Run**: Enter `rsRoadGenerator` in the Rhino command line (opens a settings window).

## Panel guide

Each row controls a road width. For a single class, fill in the first row and preview. Look for orange road segments and green junctions. Zoom in on short branches to check their connections.

<ClientShot command file="rsRoadGenerator-en.png" alt="rsRoadGenerator · Road Generator" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Draw open centrelines on the same horizontal plane. Pick curves for each road class, assigning each curve only once.
2. Enter the full road width in model units. Check intersections in the preview. If a segment disappears, check whether it is shorter than the road is wide.
3. Click Create Roads. Keep the two edges of each segment together if you plan to add markings.

## Example output

![Example network with three road widths meeting at junctions.](../../assets/rsRoadGenerator/image1.png)
*Example network with three road widths meeting at junctions.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Class 1 / 2 / 3 width | Class 1 / 2 / 3 width | Number | 30 / 20 / 10 m | Over 4 times model tolerance | Use the full width. Enter 10000 for a 10 m road in a millimetre model. |
| Centrelines | Centrelines | Curves | None | 512 per class, 1024 in total | Group roads of equal width in one class. |

**Output**: Creates road and junction surfaces with paired road edges.

**Notes**: Use [rsRoadLine](./rsRoadLine) for markings. For a road over hills, use [rsTerrainRoad](./rsTerrainRoad).
