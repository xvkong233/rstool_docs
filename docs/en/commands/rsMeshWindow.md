# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMeshWindow: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d718e267-21be-5e20-8298-915c58bd3551.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d718e267-21be-5e20-8298-915c58bd3551.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMeshWindow · Mesh Window

> [rsMenu](./rsMenu) → **Mesh** → Mesh Window

[← Back to command index](/en/commands/)

**Function**: Inset the cells of a mesh and keep the panes. Assign a glass material to the panes and pair them with matching frames.

**Run**: Enter `rsMeshWindow` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsMeshWindow/result.png'
</script>

## Before and after

Each cell in a 6 × 4 mesh is scaled to 0.68. Only the panes remain, with gaps between them.

<ClientShot command :image-src="viewportImage" file="rsMeshWindow-en.png" alt="rsMeshWindow · Mesh Window" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one or more meshes and press Enter.
2. Choose individual faces for a grid, or the whole mesh for a single inset around the perimeter.
3. Enter a scale, or switch to distance and enter an inset in model units. Press Enter to see the result.

## Example output

![The grid transitions from a flat sheet into a funnel.](../../assets/rsMeshWindow/image1.png)
*The grid transitions from a flat sheet into a funnel.*

![Inspect gaps around the bend of the funnel.](../../assets/rsMeshWindow/image2.png)
*Inspect gaps around the bend of the funnel.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Scope | Scope | Option | Each face | Faces / Whole mesh | Each Ngon counts as one cell. Remaining triangles and quads are handled separately. |
| Scale | Scale | Number | 0.8 | 0.01–1 | Stay below 1 in whole-mesh mode. |
| Distance | Distance | Number | 1 | ≥ 0.001 | Inset in model units. Start small on narrow faces. |

**Output**: Adds pane meshes and hides successful inputs.

**Notes**: Show the source again and run [rsMeshFrame](./rsMeshFrame) with matching settings. Whole-mesh mode needs one boundary loop per connected piece. Use face mode for closed or perforated pieces.
