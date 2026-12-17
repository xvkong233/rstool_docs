# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTerrainBalance: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/77da3c1d-4854-5235-85d9-2bc25e5997a6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/77da3c1d-4854-5235-85d9-2bc25e5997a6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTerrainBalance · Earthwork Balance

> Module: Terrain / Analysis & Simulation

[← Back to command index](/en/commands/)

**Function**: Compare original and processed terrain meshes to calculate cut, fill and net volume.

**Run**: Enter `rsTerrainBalance` in the Rhino command line (opens a settings window).

**Workflow**:

1. Select the original terrain meshes, then select the processed terrain meshes. Press Enter after each set.
2. Select a closed boundary to limit the calculation, or press Enter to calculate over the common area.
3. Review the cut and fill preview, common area, coverage and missing area. Set a net tolerance to check whether the current scheme falls within it.
4. Choose Summary, Point clouds or Height labels as needed, then choose Generate to write them to Rhino.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Net tolerance | Net tolerance | Volume | 1 m³ | Nonnegative | The result is within tolerance when the absolute net volume is no greater than this value. |
| Output options | Output options | Checkboxes | Summary and point clouds | Summary / Point clouds / Height labels | Height labels are spaced out at changed vertices of the original meshes. |

**Output**: A cut and fill preview, volume and coverage statistics, and the selected text or point objects in Rhino.

**Notes**: Net volume equals cut minus fill. Where coverage is incomplete, the volumes apply to the area shared by both sets. The tolerance evaluates the result. Adjust the terrain geometry in the model and run the comparison again after edits.

For road grading, see [rsTerrainRoad](./rsTerrainRoad).
