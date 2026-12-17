# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTerrainRoad: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c794c05e-9ac3-500c-8967-0ab98d0f4612.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c794c05e-9ac3-500c-8967-0ab98d0f4612.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTerrainRoad · Terrain Road

> Module: Architecture / Roads

[← Back to command index](/en/commands/)

**Function**: Build roads, junctions and side slopes on a terrain mesh using existing routes. Follow the terrain or fit a road grade.

**Run**: Enter `rsTerrainRoad` in the Rhino command line (opens a settings window).

**Workflow**:

1. On Road and terrain, pick one editable terrain mesh and one or more open routes. Review or adjust the width of each route.
2. Follow (level) tracks terrain elevation at the centerline and keeps cross sections level. Use Grade fitting to limit the longitudinal grade and set crossfall and side slopes.
3. Adjust curves, junctions and furniture as needed. Review the quick planning preview in plan and section.
4. Choose Generate roads to run the full calculation. If it reports seams or slope problems, adjust the routes or settings and run it again.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Road width | Road width | option |  |  | Set widths per route, for example for the main road and a footpath. |
| Road elevation | Road elevation | option |  | Follow terrain, grade control | Follow terrain samples the centerline and keeps cross sections level. Use grade control to adjust longitudinal grade, crown and side slopes. |

**Output**: Creates road and corresponding terrain meshes, with optional shoulders, cut and fill slopes, markings and guardrails. The original terrain is retained and hidden. Use Rhino Undo to restore it.

**Notes**: Keep the routes within the terrain footprint. Same-level junctions use route crossings or coincident endpoints. Prepare overhangs and stacked surfaces as a mesh with one elevation per XY location. The quick preview checks layout and grade. Terrain seams and side slopes are checked during full generation.

Use [rsTerrainBalance](./rsTerrainBalance) to compare cut and fill before and after road grading.
