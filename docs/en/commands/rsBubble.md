# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBubble: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/61e7a341-cca2-5d90-a8e5-de571f99b18c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/61e7a341-cca2-5d90-a8e5-de571f99b18c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBubble · Bubble Form

> [rsMenu](./rsMenu) → **Physical** → Bubble Form

[← Back to command index](/en/commands/)

**Function**: Inflate an open mesh into a cushion with a fixed rim. Compare different rises within the same footprint.

**Run**: Enter `rsBubble` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsBubble/result.png'
</script>

## Before and after

Solver example with a 6 by 4 m mesh, a 1.5 m target rise and stiffness 50. Input on the left, calculated mesh on the right.

<ClientShot command :image-src="viewportImage" file="rsBubble-en.png" alt="rsBubble · Bubble Form" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick a surface or mesh with a naked boundary. For surfaces, specify the maximum mesh edge length.
2. Enter the target height and check Output at the same prompt. Replacing a surface converts it to a mesh.
3. Enter the stiffness and check the resulting form.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Maximum edge length | Maximum edge length | length |  |  | For surface inputs, specify the maximum edge length in model units. |
| Target height | Target height | length |  | ≥ 0 | Initially 1 meter converted to document units. Subsequent runs reuse the last height. |
| Elasticity | stiffness | double | 50 | 0 – 10000 | Starts at 50 on first use. |
| Output | Output | option | New mesh | New / Replace | Check whether the original is needed before replacing it. |

**Output**: Inflate a surface or mesh with its open boundary anchored. A separate mesh is created by default.

**Notes**: Keep the default new mesh if you need the original surface parameters.
