# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBreakWall: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ef98a9e2-5588-5b18-99a8-4914e65532c5.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ef98a9e2-5588-5b18-99a8-4914e65532c5.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBreakWall · Break Wall

> [rsMenu](./rsMenu) → **Architecture** → Break Wall

[← Back to command index](/en/commands/)

**Function**: Split a 2D or 3D smart wall at an axis position while retaining valid opening hosts.

**Run**: Enter `rsBreakWall` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsBreakWall/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsBreakWall-en.png" alt="rsBreakWall · Break Wall" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select a smart wall.
2. Pick a point on the axis. To resize just the wall to the right of a door, place the split beyond the full door frame.
3. Check that each part can be selected separately before editing one side.

**Output**: Updated smart walls and associated objects.

**Notes**: The break cannot cross hosted-opening occupancy. Legacy rsBreakWall2D is merged.

The unified entry uses the actual dimension of selected walls and rejects mixed dimensions.
