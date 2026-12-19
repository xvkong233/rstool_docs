# <span class="rstool-command-icon rstool-command-icon--heading" title="rsViewshedAnalysis: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7b81fc3b-90f2-5d59-a96f-a186de59a0d1.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7b81fc3b-90f2-5d59-a96f-a186de59a0d1.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsViewshedAnalysis · Viewshed Analysis

> [rsMenu](./rsMenu) → **Analysis** → Viewshed Analysis

[← Back to command index](/en/commands/)

**Function**: Study how much of a view is visible from different windows. For venues, review stand sections, compare tiers and inspect seat obstructions.

**Run**: Enter `rsViewshedAnalysis` in the Rhino command line (opens a settings window).

## Panel guide

The illustrations cover windows, tiers and seat maps. Use Stadium seating for a single stand section.

<ClientShot command file="rsViewshedAnalysis-en.png" alt="rsViewshedAnalysis · Viewshed Analysis" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. For windows select the analysis mesh, optional obstacles and target meshes.
2. Set direction, range and colours. Create an analysis copy and use its legend to read visibility.
3. For a venue switch tabs. Set seats, targets and obstacles for a seat map, then check eye height before generating.

## Example output

![Mesh selection and parameters in the previous window-view analysis dialog](../../assets/rsViewshedAnalysis/image1.jpg)
*Previous settings dialog. Select the analysis mesh, optional occluders and target meshes, then adjust maximum distance and direction.*

![Window-view analysis results with target-visibility colors and a legend](../../assets/rsViewshedAnalysis/image2.jpg)
*Colors show how much of the target mesh is visible from each part of the analysis area. In this example, the mean is 9% and the highest value is 90.9%.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| smooth result | SmoothingIterations | list | Mild(1) | Unsmooth(0) / Mild(1) / Moderate(3) | Iteration gear for neighborhood smoothing on vertex color results |
| Result Ribbon | ColorSchemeIndex | list | 5 | Comes with the system color band list (SunlightColorSchemes) | Gradient scheme index for mapping visibility to color |
| maximum distance | MaxDistance | double | 0 (no limit) | 0 ~ 100000000 | The maximum distance of the ray; 0 means no distance limit |
| viewing direction | FrontDirectionOnly | toggle | true | on/off | Only count targets with vertex normals facing one side (removing the back side) |

**Output**: Windows generates a coloured visibility mesh and legend. Venue tools create stand sections, selected schemes or seat maps.

**Notes**: The analysis grid itself also participates in occlusion calculation; target visibility rate = visible target area / total target area; parallel calculation based on MeshRay ray intersection. A maximum distance of 0 means no limit.

By default, the command writes new colored meshes and preserves source geometry. To replace source objects on this run, select that option explicitly and check the affected scope before generating.
