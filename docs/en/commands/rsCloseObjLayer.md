# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCloseObjLayer: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0f898e7d-68fa-53ad-a4d6-912893293425.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0f898e7d-68fa-53ad-a4d6-912893293425.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCloseObjLayer · Close Object Layer

> [rsMenu](./rsMenu) → **Layer** → Close Object Layer

[← Back to command index](/en/commands/)

**Function**: Hide a whole entourage layer by picking one tree on it.

**Run**: Enter `rsCloseObjLayer` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsCloseObjLayer/example.svg'
</script>

## Worked example

Squares represent objects. Pick one on A to hide everything on that layer.

<ClientShot command :image-src="viewportImage" file="rsCloseObjLayer-en.png" alt="rsCloseObjLayer · Close Object Layer" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Make the layer you want to draw on current.
2. Pick one object per layer to hide and press Enter. Turn layers back on in the Layers panel.

**Output**: Turns off eligible layers without moving their contents.

**Notes**: Skips the current layer and its ancestors, locked or hidden layers and references. Use [rsLockObjLayer](./rsLockObjLayer) to keep a visible underlay.
