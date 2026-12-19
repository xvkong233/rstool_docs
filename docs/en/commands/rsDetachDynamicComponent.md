# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDetachDynamicComponent: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/dc3d4e39-b0c8-57cc-85d2-585ea4cc952b.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/dc3d4e39-b0c8-57cc-85d2-585ea4cc952b.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDetachDynamicComponent · Detach Dynamic Component

> [rsMenu](./rsMenu) → **Dynamic Components** → Detach Dynamic Component

[← Back to command index](/en/commands/)

**Function**: Detach a door at its chosen position and opening angle to cut the leaves or edit individual details directly.

**Run**: Enter `rsDetachDynamicComponent` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsDetachDynamicComponent/example.svg'
</script>

## Worked example

The dashed outline indicates the dynamic instance. Detaching keeps its shape and drops its links.

<ClientShot command :image-src="viewportImage" file="rsDetachDynamicComponent-en.png" alt="rsDetachDynamicComponent · Detach Dynamic Component" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Set the instance dimensions and action state. Save a copy for later parametric edits.
2. Select the instances, confirm and check how many were detached.

**Output**: Detached instances become ordinary geometry. Other instances stay linked.

**Notes**: For independent rules with parameters intact, save a separate template in Component Options.
