# <span class="rstool-command-icon rstool-command-icon--heading" title="rsReduceMeshByCurvature: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/dfa12005-83bd-506a-a23f-754683441517.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/dfa12005-83bd-506a-a23f-754683441517.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsReduceMeshByCurvature · Reduce Mesh by Curvature

> [rsMenu](./rsMenu) → **Mesh** → Reduce Mesh by Curvature

[← Back to command index](/en/commands/)

**Function**: Simplify flatter parts of a dense terrain while keeping more triangles on ridges, slopes and bends.

**Run**: Enter `rsReduceMeshByCurvature` in the Rhino command line (opens a settings window).

## Panel guide

Set detail first, then refine edge lengths and border protection. Selected meshes share settings but are processed separately.

<ClientShot command file="rsReduceMeshByCurvature-en.png" alt="rsReduceMeshByCurvature · Reduce Mesh by Curvature" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one or more meshes and preview Balanced.
2. Compare the face count and silhouette. Increase the maximum length on flat ground or lower the minimum length or angle to refine ridges.
3. Protect borders at seams, check source visibility and confirm.

## Example output

![With length limits of 0.15 and 0.72, this mesh went from 1,536 to 400 triangles. Compare density on gentle slopes and ridges.](../../assets/rsReduceMeshByCurvature/result.png)
*With length limits of 0.15 and 0.72, this mesh went from 1,536 to 400 triangles. Compare density on gentle slopes and ridges.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Detail | Detail | Number | 55 | 0–100 | Move right to retain more detail. |
| Preset | Preset | Option | Balanced | Conservative, Balanced, Strong, Custom | Compare presets before fine-tuning. |
| Min / max length | Min / max length | Number | Estimated | Model units | Initial estimates are about 0.65 and 2.5 times the average edge. |
| Angle / bias | Angle / bias | Number | 25° / 1.25 | Adaptive | Lower either value to retain detail. |
| Iterations | Iterations | Number | 8 | Whole passes | Pass count alone cannot set the final face count. |

**Output**: Each input produces a separate reduced mesh. Originals are hidden by default.

**Notes**: Detail is not a retention percentage. Shape, length limits and protected edges all affect the final count.
