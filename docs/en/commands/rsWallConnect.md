# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallConnect: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/30a507e6-1a76-5519-bcf5-ba291eb8c4d9.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/30a507e6-1a76-5519-bcf5-ba291eb8c4d9.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallConnect · Connect Walls

> [rsMenu](./rsMenu) → **Architecture** → Connect Walls

[← Back to command index](/en/commands/)

**Function**: Bring two straight walls to a shared intersection, or terminate a curtain wall against a wall face or an adjacent curtain wall.

**Run**: Enter `rsWallConnect` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsWallConnect/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsWallConnect-en.png" alt="rsWallConnect · Connect Walls" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. For ordinary walls, click the part to keep on each straight wall. Use two plan walls or two 3D walls.
2. For a curtain wall, pick the end first and then the receiving wall face or adjoining straight 3D curtain wall.
3. Use Gap for clearance and Alignment where offered on a straight curtain wall. Check the preview and press Enter. Use Detach to release an existing end condition.

**Output**: Updated smart walls and associated objects.

**Notes**: Ordinary walls remain separate and need overlapping heights in 3D. For adjoining straight curtain walls, check that the baselines meet, the tops and bases match and a corner post fits.

To change the joint of intersecting ordinary walls, use [rsWallJoint](./rsWallJoint).
