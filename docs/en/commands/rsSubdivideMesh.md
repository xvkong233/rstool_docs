# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSubdivideMesh: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e8d79d3b-b944-56f1-be02-664d9a8c6a1f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e8d79d3b-b944-56f1-be02-664d9a8c6a1f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSubdivideMesh · Subdivide Mesh

> [rsMenu](./rsMenu) → **Mesh** → Subdivide Mesh

[← Back to command index](/en/commands/)

**Function**: Round a coarse mesh with Catmull–Clark subdivision. Establish the form at low resolution before adding detail.

**Run**: Enter `rsSubdivideMesh` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsSubdivideMesh/result.png'
</script>

## Before and after

Compare the corners and silhouette of the box after two passes.

<ClientShot command :image-src="viewportImage" file="rsSubdivideMesh-en.png" alt="rsSubdivideMesh · Subdivide Mesh" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select a mesh and start with one pass.
2. For open meshes, choose free borders, fixed corners or fixed edges and confirm.

## Example output

![A coarse funnel with sharp transitions.](../../assets/rsSubdivideMesh/image1.png)
*A coarse funnel with sharp transitions.*

![Smoother transitions after subdivision.](../../assets/rsSubdivideMesh/image2.png)
*Smoother transitions after subdivision.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Passes | Passes | Number | 1 | 1–6 | Each pass adds faces. Inspect one pass at a time. |
| Boundary | Boundary | Option | Fixed corners | Free / Fixed corners / Fixed edges | Fix edges to preserve the entire seam. |

**Output**: Creates a denser, smoother mesh and hides the original.

**Notes**: Fixed edges applies to open boundaries. It does not lock every crease on a closed box.
