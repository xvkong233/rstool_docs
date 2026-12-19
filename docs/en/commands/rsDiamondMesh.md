# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDiamondMesh: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/69eceea0-1e41-58b0-8765-200665454d0f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/69eceea0-1e41-58b0-8765-200665454d0f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDiamondMesh · Diamond Mesh

> [rsMenu](./rsMenu) → **Mesh** → Diamond Mesh

[← Back to command index](/en/commands/)

**Function**: Turn an orthogonal grid into a diagonal pattern for facade or gridshell studies.

**Run**: Enter `rsDiamondMesh` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsDiamondMesh/result.png'
</script>

## Before and after

Trace a diagonal on the right through the midpoints of neighboring edges on the left.

<ClientShot command :image-src="viewportImage" file="rsDiamondMesh-en.png" alt="rsDiamondMesh · Diamond Mesh" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one mesh and confirm.
2. Show mesh wires and inspect the diagonal pattern and border faces.

## Example output

![The original grid follows the funnel.](../../assets/rsDiamondMesh/image1.png)
*The original grid follows the funnel.*

![Diagonal cells narrow near the opening.](../../assets/rsDiamondMesh/image2.png)
*Diagonal cells narrow near the opening.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Output**: Adds a diamond mesh and hides the source.

**Notes**: Stretched faces lead to narrow diamonds. Adjust the source proportions first.
