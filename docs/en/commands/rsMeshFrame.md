# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMeshFrame: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c29fe541-5687-5561-857c-6bd14033a4f3.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c29fe541-5687-5561-857c-6bd14033a4f3.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMeshFrame · Mesh Frame

> [rsMenu](./rsMenu) → **Mesh** → Mesh Frame

[← Back to command index](/en/commands/)

**Function**: Turn grid cells into open frames. Lay out the grid of a skylight first and the frames will follow its edges.

**Run**: Enter `rsMeshFrame` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsMeshFrame/result.png'
</script>

## Before and after

Each cell in a 6 × 4 mesh is scaled to 0.68. Only the rim remains.

<ClientShot command :image-src="viewportImage" file="rsMeshFrame-en.png" alt="rsMeshFrame · Mesh Frame" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one or more meshes and press Enter.
2. Choose individual faces for a grid, or the whole mesh for a single inset around the perimeter.
3. Enter a scale, or switch to distance and enter an inset in model units. Press Enter to see the result.

## Example output

![The grid transitions from a flat sheet into a funnel.](../../assets/rsMeshFrame/image1.png)
*The grid transitions from a flat sheet into a funnel.*

![Inspect frame widths around the bend.](../../assets/rsMeshFrame/image2.png)
*Inspect frame widths around the bend.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Scope | Scope | Option | Each face | Faces / Whole mesh | Each Ngon counts as one cell. Remaining triangles and quads are handled separately. |
| Scale | Scale | Number | 0.8 | 0.01–0.99 | Larger values give thinner frames. |
| Distance | Distance | Number | 1 | ≥ 0.001 | Inset in model units. Start small on narrow faces. |

**Output**: Adds frame meshes and hides successful inputs.

**Notes**: Show the source again and run [rsMeshWindow](./rsMeshWindow) with matching settings. Whole-mesh mode needs one boundary loop per connected piece. Use face mode for closed or perforated pieces.
