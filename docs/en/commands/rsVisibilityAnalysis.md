# <span class="rstool-command-icon rstool-command-icon--heading" title="rsVisibilityAnalysis: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/74061106-f292-5d86-b46c-fc3850605064.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/74061106-f292-5d86-b46c-fc3850605064.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsVisibilityAnalysis · Visibility Analysis

> [rsMenu](./rsMenu) → **Analysis** → Visibility Analysis

[← Back to command index](/en/commands/)

**Function**: Use observer mode to find streets with views of a landmark. Switch to target mode to locate the most visible facade areas.

**Run**: Enter `rsVisibilityAnalysis` in the Rhino command line (opens a settings window).

## Panel guide

Each mode colours a different side of the study. Compare the two examples below.

<ClientShot command file="rsVisibilityAnalysis-en.png" alt="rsVisibilityAnalysis · Visibility Analysis" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose targets, the observer surface and optional obstacles in the panel.
2. Choose the mode and distance limit or leave it at zero. Check both normal filters.
3. Generate a copy and read percentages from the legend.

## Example output

![Visibility result mesh in Observer Surface mode](../../assets/rsVisibilityAnalysis/image1.jpg)
*Observer Surface mode colors the result by the fraction of the target visible from each point on the observer surface. The example legend is capped at 50%.*

![Facade visibility result in Target Building mode](../../assets/rsVisibilityAnalysis/image2.jpg)
*In Target Building mode, colors show which target faces are more visible from the observer surface. The example legend is capped at 15.8%.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| analysis mode | Mode | list | ObserverSurface | ObserverSurface / TargetBuilding | Observation surface mode = analyze which observation points can see the target; observed building mode = analyze which points of the building can be seen |
| maximum distance | MaxDistance | double | 0 | 0 – 100000000 (model unit), 0 means no limit | Lines of sight beyond this distance are ignored; 0 = no limit |
| smooth result | SmoothingIterations | list | Light | NoSmooth=0 / Light=1 / Medium=3 | Visibility results smoothing intensity; default 1 |
| Result Ribbon | ColorSchemeIndex | list | 5 | SunlightColorSchemes scheme list | The default index is 5 |
| Ignore points facing away from the viewing surface | FilterObserverBackfaces | toggle | true |  | Whether to skip back points in observation plane mode |
| Only count target points facing the observation surface | FilterTargetBackfaces | toggle | true |  | In the observed building mode, whether to count only points with normals facing the observer |

**Output**: Visibility Percent Vertex Shading Mesh + Legend

**Notes**: Visibility is determined by ray-grid occlusion; a maximum distance of 0 means no limit.

By default, the command writes new colored meshes and preserves source geometry. To replace source objects on this run, select that option explicitly and check the affected scope before generating.
