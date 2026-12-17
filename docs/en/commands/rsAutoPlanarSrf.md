# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAutoPlanarSrf: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3837080f-034d-5a02-b232-be07ba3deeec.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3837080f-034d-5a02-b232-be07ba3deeec.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAutoPlanarSrf · Auto Planar Surface

> Module: Geometry / Surfaces

[← Back to command index](/en/commands/)

**Function**: Find enclosed regions in intersecting, nested or slightly gapped planar linework and turn the chosen regions into separate surfaces.

**Run**: Enter `rsAutoPlanarSrf` in the Rhino command line (command-line interaction).

**Workflow**:

1. Select the linework. All colored regions start selected. Orange lines mark repairs and red exclamation marks flag unresolved gaps.
2. Click inside a region to toggle it. With two nested rectangles, deselect the center to leave a hole.
3. For missing faces, check the gap distance or edit the curves locally. Recalculation selects everything again, so recheck any holes.
4. Press Enter to create individual faces on the current layer. Esc cancels surface creation.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| MaxGap | MaxGap | length | Initially 10× absolute tolerance |  | Keep this at or above the absolute tolerance. A large value can close intentional gaps. |
| EditCurves | EditCurves | action |  |  | Hover over an endpoint to preview a repair and click to apply it. Press Enter or Esc to return to the surface preview. |

**Notes**: Automatic repairs affect a working copy. Manual edits change the source curves and remain after canceling surface creation. Undo them separately.
