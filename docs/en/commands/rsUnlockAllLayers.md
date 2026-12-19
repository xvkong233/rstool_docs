# <span class="rstool-command-icon rstool-command-icon--heading" title="rsUnlockAllLayers: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ed432ffc-5915-588d-ad80-ed9dea3a4c37.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ed432ffc-5915-588d-ad80-ed9dea3a4c37.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsUnlockAllLayers · Unlock All Layers

> [rsMenu](./rsMenu) → **Layer** → Unlock All Layers

[← Back to command index](/en/commands/)

**Function**: Clear locks across local layers in an inherited model, including persistent locks on child layers.

**Run**: Enter `rsUnlockAllLayers` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsUnlockAllLayers/example.svg'
</script>

## Worked example

Both locks open in one run. No selection is needed.

<ClientShot command :image-src="viewportImage" file="rsUnlockAllLayers-en.png" alt="rsUnlockAllLayers · Unlock All Layers" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Check which reference drawings need to stay locked. Running the command unlocks all eligible layers.
2. Inspect the lock column and relock any underlays you still need to protect.

**Output**: Clears local layer locks and persistent locks while skipping references.

**Notes**: Hidden layers stay hidden. Individually locked objects keep their locks.
