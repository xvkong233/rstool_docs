# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallBoolean: right-click the rsWallRemoveHole button" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/2872ff54-efe1-54ca-a913-24676dd290c9.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/2872ff54-efe1-54ca-a913-24676dd290c9.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallBoolean · Boolean Wall Openings

> [rsMenu](./rsMenu) → **Architecture** → Boolean Wall Openings

[← Back to command index](/en/commands/)

> Right-click the [rsWallRemoveHole](./rsWallRemoveHole) toolbar button to run this command. The two commands share the visible button icon.

**Function**: Cut custom openings in 3D walls with closed solids. Successful cutters are deleted, so duplicate any solids you need to keep first.

**Run**: Enter `rsWallBoolean` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsWallBoolean/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsWallBoolean-en.png" alt="rsWallBoolean · Boolean Wall Openings" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select the 3D walls and press Enter.
2. Select closed solids intersecting the walls and press Enter to cut.
3. Check the cuts. To fill the custom openings, use rsWallRemoveHole.

**Output**: 3D smart walls with free openings.

**Notes**: You can also click Cut openings in the 3D [rsWall](./rsWall) panel. [Remove cuts](./rsWallRemoveHole) does not restore deleted cutters.

For a round vent, pass a solid cylinder through the full wall thickness. Select the wall, then the cylinder. For a framed arch use the profile option in [rsWindow](./rsWindow).
