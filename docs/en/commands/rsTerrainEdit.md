# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTerrainEdit: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c79850b4-c259-530a-8bf1-57d099ebaf4c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c79850b4-c259-530a-8bf1-57d099ebaf4c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTerrainEdit · Edit Terrain

> [rsMenu](./rsMenu) → **Site & Terrain** → Edit Terrain

[← Back to command index](/en/commands/)

**Function**: Outline part of a terrain mesh with closed curves. Use Hole for a vertical-sided pit or CutAndFill to grade the edges back to the original terrain.

**Run**: Enter `rsTerrainEdit` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsTerrainEdit/image1.png'
</script>

## Viewport example

Use the Rhino command line. Select the markers to see how the boundary relates to the mesh. **The result replaces the selected terrain. Duplicate it first if you need a before-and-after comparison.**

<ClientShot command :image-src="viewportImage" file="rsTerrainEdit-en.png" alt="rsTerrainEdit · Edit Terrain" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one editable terrain mesh. Change Mode while picking the mesh or the boundaries.
2. Pick one or more closed curves. Enter a depth for a pit or a slope angle for grading. Leave room for the slope outside the boundary.
3. Press Enter, compare the reported success count with the number of outlines and inspect the pit floor, walls or slope toe.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Mode | Mode | Option | Choose at prompt | Hole / CutAndFill | Build walls and a floor, or grade out from the outline. |
| HoleDepth | HoleDepth | Number | Initially 0, enter a value | Over twice the model tolerance | Enter model units. The last successful depth is remembered across unit changes. |
| CutAndFillAngle | CutAndFillAngle | Number | 45° | Between 0° and 90°, exclusive | At the same height difference, a gentler slope takes more space. |

**Output**: Replaces the terrain with the edited mesh and keeps the input curves.

**Notes**: If a region is missing, check for an open outline. Compare the backup and edited meshes with [rsTerrainBalance](./rsTerrainBalance) to estimate cut and fill.
