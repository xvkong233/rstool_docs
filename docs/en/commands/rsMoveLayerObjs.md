# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMoveLayerObjs: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/56949ccf-e721-546f-a0a2-462365762cab.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/56949ccf-e721-546f-a0a2-462365762cab.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMoveLayerObjs · Move Layer Objects

> [rsMenu](./rsMenu) → **Layer** → Move Layer Objects

[← Back to command index](/en/commands/)

**Function**: Identify layers by picking reference objects, then move every object on those layers to one destination while preserving layer-based material appearance.

**Run**: Enter `rsMoveLayerObjs` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsMoveLayerObjs/example.svg'
</script>

## Worked example

A contains two objects and B contains one. Pick one from each layer and all three move to C.

<ClientShot command :image-src="viewportImage" file="rsMoveLayerObjs-en.png" alt="rsMoveLayerObjs · Move Layer Objects" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Check the reference layers. Picking a block also includes layers of its nested contents.
2. Pick reference objects and press Enter. Choose one visible, unlocked destination in Rhino’s layer list.
3. After confirming the target, inspect both layers and check materials in a rendered view.

**Output**: Source layers remain. Layer-based materials become object assignments.

**Notes**: To move just the selected objects, use Rhino Properties. Editing shared block members affects other instances.
