# <span class="rstool-command-icon rstool-command-icon--heading" title="rsLockObjLayer: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/73221404-8e39-5ae2-98b3-008984b26196.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/73221404-8e39-5ae2-98b3-008984b26196.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsLockObjLayer · Lock Object Layer

> [rsMenu](./rsMenu) → **Layer** → Lock Object Layer

[← Back to command index](/en/commands/)

**Function**: Keep an underlay visible without picking it accidentally. Select one object per layer to lock it.

**Run**: Enter `rsLockObjLayer` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsLockObjLayer/example.svg'
</script>

## Worked example

A and B stay visible as locked references. C stays current.

<ClientShot command :image-src="viewportImage" file="rsLockObjLayer-en.png" alt="rsLockObjLayer · Lock Object Layer" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Switch to the layer where you will continue drawing.
2. Pick underlay objects or reference curves, press Enter and check the layer locks.

**Output**: Each identified layer is locked once with persistent locking enabled.

**Notes**: Current and reference layers are skipped. Unlock individual layers in the Layers panel.
