# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSprinkerBrush: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0b62d64c-63cf-5807-abdd-9b212cfd7f92.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0b62d64c-63cf-5807-abdd-9b212cfd7f92.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSprinkerBrush · Sprinkler Brush

> [rsMenu](./rsMenu) → **Transform** → Sprinkler Brush

[← Back to command index](/en/commands/)

**Function**: Paint shrubs along a path or scatter rocks on part of a slope. Erase unwanted preview placements before committing.

**Run**: Enter `rsSprinkerBrush` in the Rhino command line (opens a settings window).

## Panel guide

Example radius 2 and density 10 per stamp. Test a short stroke before tuning radius and spacing.

<ClientShot command file="rsSprinkerBrush-en.png" alt="rsSprinkerBrush · Sprinkler Brush" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run, pick source objects, then choose the target surfaces.
2. Adjust source weights, brush radius, stamp density, random rotation, and scale.
3. Drag with the left mouse button to paint; Ctrl+left erases scatter from the current preview.
4. Press Enter to create the objects, or Esc to discard the preview.

## Example output

![Brush schematic. A stroke along the blue band places objects near the path.](../../assets/rsSprinkerBrush/example.svg)
*Brush schematic. A stroke along the blue band places objects near the path.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

### Sources and brush

Choose what to scatter, coverage, and density before painting. Weights change relative occurrence.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Source weights | sourceWeight | double | Current per-source values | ≥0; total must be positive | Relative selection probability, not an exact count. |
| Brush radius | radius | double | Initially estimated, then reused | Greater than model tolerance | Document units; controls each stamp’s coverage. |
| Density per stamp | density | int | 10; may reuse last value | 1–1000 | Placement attempts per stamp; spacing and other constraints may reduce the result. |

### Variation and alignment

Rotation, scale, and spacing shape the distribution. Surface alignment helps on slopes; check source orientation first.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Rotation range | rotation | double | Previous settings | 0–360° | Adds rotation variation. |
| Minimum / maximum scale | scale | double | Previous settings | 0.01–1000000; minimum ≤ maximum | Uniform scale factors, not lengths. |
| Minimum distance | minimumDistance | double | Previous settings | ≥0 | Limits proximity between placement points, not exact geometry collisions. |
| Align to surface | alignToSurface | bool | Previous settings | On / Off | Controls whether source orientation follows the target surface. |
| Random seed | randomSeed | int | Previous settings | Integer | Controls randomness; brush paths and stamp counts also affect the result. |

### Preview and commit

Painting shows a preview; objects are created only on confirmation. Detailed previews cost more with complex source geometry.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Preview mode | previewMode | list | Previous settings | Box wireframe / Object wireframe / Shaded preview | Box previews are lighter for large models. |

**Output**: Brush multiple source objects onto surfaces, meshes, or SubDs for vegetation, stones, and other local scatter.

**Notes**: The command name is intentionally documented as rsSprinkerBrush, matching the plugin spelling. Targets are read when selected; reselect after editing them. Settings are saved after a successful commit and the created result can be undone in one operation.

Ctrl+Z undoes a paint or erase stroke. New spacing affects future strokes. Use the cleanup action to apply spacing to the current preview and undo cleanup if needed.
