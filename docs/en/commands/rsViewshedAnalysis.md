# <span class="rstool-command-icon rstool-command-icon--heading" title="rsViewshedAnalysis: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7b81fc3b-90f2-5d59-a96f-a186de59a0d1.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7b81fc3b-90f2-5d59-a96f-a186de59a0d1.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsViewshedAnalysis · Viewshed Analysis

> Module: Analysis / Building Performance Analysis

[← Back to command index](/en/commands/)

**Function**: A colored mesh and a legend showing mean and best visibility. With the default settings, the input mesh is preserved.

![Mesh selection and parameters in the previous window-view analysis dialog](../../assets/rsViewshedAnalysis/image1.jpg)
*Previous settings dialog. Select the analysis mesh, optional occluders and target meshes, then adjust maximum distance and direction.*

![Window-view analysis results with target-visibility colors and a legend](../../assets/rsViewshedAnalysis/image2.jpg)
*Colors show how much of the target mesh is visible from each part of the analysis area. In this example, the mean is 9% and the highest value is 90.9%.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsViewshedAnalysis` in the Rhino command line (opens a settings window).

**Workflow**:

1. Command line input rsViewshedAnalysis
2. In the pop-up "Building Window View Analysis" dialog box, click "Select Analysis Grid" and pick a grid as the analysis object.
3. Click "Select Occlusion Grid" (optional) to pick the occlusion grid; click "Select Target Grid" to pick one or more target grids.
4. Set parameters such as result smoothing/result color band/maximum distance/observation direction
5. Click "Start Analysis" and wait for the ray parallel calculation to complete
6. Calculate target visibility. The default creates a new colored mesh and a legend with mean and best values.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| smooth result | SmoothingIterations | list | Mild(1) | Unsmooth(0) / Mild(1) / Moderate(3) | Iteration gear for neighborhood smoothing on vertex color results |
| Result Ribbon | ColorSchemeIndex | list | 5 | Comes with the system color band list (SunlightColorSchemes) | Gradient scheme index for mapping visibility to color |
| maximum distance | MaxDistance | double | 0 (no limit) | 0 ~ 100000000 | The maximum distance of the ray; 0 means no distance limit |
| viewing direction | FrontDirectionOnly | toggle | true | on/off | Only count targets with vertex normals facing one side (removing the back side) |

**Notes**: The analysis grid itself also participates in occlusion calculation; target visibility rate = visible target area / total target area; parallel calculation based on MeshRay ray intersection. A maximum distance of 0 means no limit.

By default, the command writes new colored meshes and preserves source geometry. To replace source objects on this run, select that option explicitly and check the affected scope before generating.
