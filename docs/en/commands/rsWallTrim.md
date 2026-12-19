# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallTrim: right-click the rsWallExtend button" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f932fdaf-631b-543f-a6df-30a5680999b6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f932fdaf-631b-543f-a6df-30a5680999b6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallTrim · Trim Wall

> [rsMenu](./rsMenu) → **Architecture** → Trim Wall

[← Back to command index](/en/commands/)

> Right-click the [rsWallExtend](./rsWallExtend) toolbar button to run this command. The two commands share the visible button icon.

**Function**: Trim wall segments that cross a boundary wall. Click the parts to remove or process several walls together.

**Run**: Enter `rsWallTrim` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsWallTrim/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsWallTrim-en.png" alt="rsWallTrim · Trim Wall" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select a boundary wall.
2. Click each unwanted segment beyond the boundary or box-select several. Check which side will be removed.
3. Enter commits the batch together.

**Output**: Updated smart walls and associated objects.

**Notes**: Cuts cannot remove or cross the full occupancy of hosted openings. Missing or ambiguous intersections are rejected.

The unified entry uses the actual dimension of selected walls and rejects mixed dimensions.
