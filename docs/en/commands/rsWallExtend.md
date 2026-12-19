# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallExtend: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f932fdaf-631b-543f-a6df-30a5680999b6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f932fdaf-631b-543f-a6df-30a5680999b6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallExtend · Extend Wall

> [rsMenu](./rsMenu) → **Architecture** → Extend Wall

[← Back to command index](/en/commands/)

**Function**: Extend partitions to a corridor wall. Pick the target wall first, then click or box-select the walls to extend.

**Run**: Enter `rsWallExtend` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsWallExtend/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsWallExtend-en.png" alt="rsWallExtend · Extend Wall" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select the target wall, then the same-dimension walls to extend.
2. Point picking indicates the nearby end; window selection lets the tool determine an extendable end.
3. Enter applies the edit; check reported skips.

**Output**: Updated smart walls and associated objects.

**Notes**: Legacy rsWall2dExtend is merged. The target is excluded from extension.

The unified entry uses the actual dimension of selected walls and rejects mixed dimensions.
