# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallAutoJoin: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c724088b-7f74-5c21-bfdd-4fea7857c5d0.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c724088b-7f74-5c21-bfdd-4fea7857c5d0.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallAutoJoin · Auto-Join Walls

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

**Function**: Recalculate joints between intersecting smart walls to clean up overlapping edges.

**Run**: Enter `rsWallAutoJoin` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsWallAutoJoin/example.svg'
</script>

## Worked example

For a T junction, select the walls around the crossing. Check the seam after rebuilding.

<ClientShot command :image-src="viewportImage" file="rsWallAutoJoin-en.png" alt="rsWallAutoJoin · Auto-Join Walls" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select same-dimension smart walls for automatic junctions.
2. Enter applies the edit; inspect the junctions.

**Output**: Updated smart walls and associated objects.

**Notes**: This covers the former rsWall2DAutoJoin operation. Process 2D and 3D sets separately. See [rsWallReconnect](./rsWallReconnect) for the menu entry.
