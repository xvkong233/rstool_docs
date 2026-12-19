# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallRemoveHole: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/2872ff54-efe1-54ca-a913-24676dd290c9.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/2872ff54-efe1-54ca-a913-24676dd290c9.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallRemoveHole · Wall Remove Hole

> [rsMenu](./rsMenu) → **Architecture** → Wall Remove Hole

[← Back to command index](/en/commands/)

**Function**: Fill the custom Boolean cuts in the selected 3D walls while retaining doors, windows and elevators. Deleted cutters are not restored.

**Run**: Enter `rsWallRemoveHole` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsWallRemoveHole/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsWallRemoveHole-en.png" alt="rsWallRemoveHole · Wall Remove Hole" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select the 3D walls. All custom cuts on each selected wall will be filled.
2. If you need to recreate specific openings, prepare replacement cutters before proceeding.
3. Press Enter and inspect the wall and the door, window and elevator openings.

**Output**: 3D smart walls with free Boolean cuts removed.

**Notes**: This does not delete doors or windows. Move or delete their corresponding hosted objects to remove those openings. Also available as Remove openings in the rsWall 3D panel.
