# <span class="rstool-command-icon rstool-command-icon--heading" title="rsVisibilityAnalysis: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/74061106-f292-5d86-b46c-fc3850605064.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/74061106-f292-5d86-b46c-fc3850605064.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsVisibilityAnalysis · Visibility Analysis

> Module: Analysis / Building Performance Analysis

[← Back to command index](/en/commands/)

**Function**: Visibility Percent Vertex Shading Mesh + Legend

![Visibility result mesh in Observer Surface mode](../../assets/rsVisibilityAnalysis/image1.jpg)
*Observer Surface mode colors the result by the fraction of the target visible from each point on the observer surface. The example legend is capped at 50%.*

![Facade visibility result in Target Building mode](../../assets/rsVisibilityAnalysis/image2.jpg)
*In Target Building mode, colors show which target faces are more visible from the observer surface. The example legend is capped at 15.8%.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsVisibilityAnalysis` in the Rhino command line (opens a settings window).

**Workflow**:

1. Pop up the Eto dialog box (VisibilityAnalysisSettingsDialog)
2. Select analysis mode (observation surface/observed building)
3. Pick the observation surface mesh and the observed target mesh respectively according to the mode
4. Set maximum distance, smoothing, color matching and back filtering options
5. After confirmation, calculate the visibility percentage and write the vertex color, with legend

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| analysis mode | Mode | list | ObserverSurface | ObserverSurface / TargetBuilding | Observation surface mode = analyze which observation points can see the target; observed building mode = analyze which points of the building can be seen |
| maximum distance | MaxDistance | double | 0 | 0 – 100000000 (model unit), 0 means no limit | Lines of sight beyond this distance are ignored; 0 = no limit |
| smooth result | SmoothingIterations | list | Light | NoSmooth=0 / Light=1 / Medium=3 | Visibility results smoothing intensity; default 1 |
| Result Ribbon | ColorSchemeIndex | list | 5 | SunlightColorSchemes scheme list | The default index is 5 |
| Ignore points facing away from the viewing surface | FilterObserverBackfaces | toggle | true |  | Whether to skip back points in observation plane mode |
| Only count target points facing the observation surface | FilterTargetBackfaces | toggle | true |  | In the observed building mode, whether to count only points with normals facing the observer |

**Notes**: Visibility is determined by ray-grid occlusion; a maximum distance of 0 means no limit.

By default, the command writes new colored meshes and preserves source geometry. To replace source objects on this run, select that option explicitly and check the affected scope before generating.
