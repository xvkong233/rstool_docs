# <span class="rstool-command-icon rstool-command-icon--heading" title="rsNewLayer: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d0354ebf-596f-5c33-8fa6-aced691ad74a.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d0354ebf-596f-5c33-8fa6-aced691ad74a.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsNewLayer · New Layer

> [rsMenu](./rsMenu) → **Layer** → New Layer

[← Back to command index](/en/commands/)

**Function**: Enter a name to create a layer and make it current, or switch to an existing sibling with that name.

**Run**: Enter `rsNewLayer` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsNewLayer/example.svg'
</script>

## Worked example

While drawing walls on Level 1, enter Door to create a sibling of Wall under Level 1.

<ClientShot command :image-src="viewportImage" file="rsNewLayer-en.png" alt="rsNewLayer · New Layer" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Check the current layer. To add a sibling, start on an existing child of the desired parent.
2. Enter a single layer name, press Enter and check the current-layer mark.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Layer name | Layer name | Text | Enter a name | 1–255 characters | Enter one name without a nested path. |

**Output**: Creates or activates a sibling layer. Existing geometry stays on its layers.

**Notes**: Sibling names match regardless of case. The target and its parents must be visible and unlocked.
