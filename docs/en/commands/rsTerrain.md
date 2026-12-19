# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTerrain: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/53f25ae8-256b-51a6-bc43-2b716802e7d5.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/53f25ae8-256b-51a6-bc43-2b716802e7d5.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTerrain · Terrain Mesh

> [rsMenu](./rsMenu) → **Site & Terrain** → Terrain Mesh

[← Back to command index](/en/commands/)

**Function**: Build a triangulated terrain mesh from elevated contours, survey points or point clouds. Mix inputs to fill gaps, for example by adding a summit point between contours.

**Run**: Enter `rsTerrain` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsTerrain/image1.png'
</script>

## Viewport example

The elevated contours on the left produce the terrain on the right. Follow the Rhino command line for this tool.

<ClientShot command :image-src="viewportImage" file="rsTerrain-en.png" alt="rsTerrain · Terrain Mesh" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Check the contour elevations in a side view. Select curves, points or clouds and press Enter.
2. For contours, enter a sampling distance along the curves. Point-only input uses the points directly. With clouds and no contours, cloud spacing is estimated.
3. Inspect edge triangles from above and check for spikes from the side. If something looks wrong, check the source point elevations.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Contour spacing along curve | Contour spacing along curve | Number | Initially 5 m | Positive | Enter model units. The last spacing is remembered. It controls point density along each contour without changing elevations. |

**Output**: Merges nearby samples and triangulates their XY positions using Delaunay triangulation, keeping the elevations on the resulting mesh.

**Notes**: You need at least three distinct, non-collinear points in plan. Cloud sampling is capped at 100,000 points and overall sampling at one million. Increase the spacing or work in smaller areas for dense data.
