# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallReconnect: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0c941e31-6c47-56e0-8918-6da111c14cb3.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0c941e31-6c47-56e0-8918-6da111c14cb3.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallReconnect · Rebuild Wall Junctions

> [rsMenu](./rsMenu) → **Architecture** → Rebuild Wall Junctions

[← Back to command index](/en/commands/)

**Function**: Recalculate junctions when moving or resizing walls leaves a gap or overlap at a corner.

**Run**: Enter `rsWallReconnect` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsWallReconnect/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsWallReconnect-en.png" alt="rsWallReconnect · Rebuild Wall Junctions" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select smart walls of one dimension to repair.
2. Press Enter to recalculate. Check that wall edges meet on both sides of the junction.

**Output**: Updated smart walls and associated objects.

**Notes**: Legacy rsWall2DReconnect is merged into this entry.

The unified entry uses the actual dimension of selected walls and rejects mixed dimensions.

If the ends do not meet, use [rsWallConnect](./rsWallConnect) first. Use [rsWallJoint](./rsWallJoint) to set a miter or butt joint.
