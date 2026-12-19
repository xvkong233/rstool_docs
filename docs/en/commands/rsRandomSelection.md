# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRandomSelection: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/006465b0-9925-5871-8ffe-32f5bd11260c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/006465b0-9925-5871-8ffe-32f5bd11260c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRandomSelection · Random Selection

> [rsMenu](./rsMenu) → **Selection** → Random Selection

[← Back to command index](/en/commands/)

**Function**: Pick a random subset of objects. For a row of trees, select some at random and apply a second material.

**Run**: Enter `rsRandomSelection` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsRandomSelection/example.svg'
</script>

## Worked example

Each of the 24 circles gets a chance. A probability of 50% does not guarantee exactly 12 selections.

<ClientShot command :image-src="viewportImage" file="rsRandomSelection-en.png" alt="rsRandomSelection · Random Selection" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select the objects to sample and press Enter.
2. Enter a percentage such as 50 and press Enter to inspect the selection.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Percentage | Percentage | Number | Initially 50 | 0–100 | Reuses the previous setting. Zero selects none and 100 selects all. |

**Output**: Each object is sampled independently. Geometry and attributes stay unchanged.

**Notes**: For a density gradient along a curve, use [rsGradientSelcectByCrv](./rsGradientSelcectByCrv).
