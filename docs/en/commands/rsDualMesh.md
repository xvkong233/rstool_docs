# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDualMesh: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ff71dd5b-d76d-54e3-aa06-173201f13f54.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ff71dd5b-d76d-54e3-aa06-173201f13f54.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDualMesh · Dual Mesh

> [rsMenu](./rsMenu) → **Mesh** → Dual Mesh

[← Back to command index](/en/commands/)

**Function**: Rebuild panels around the original vertices. Each junction becomes a new cell, useful for polygonal skins.

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsDualMesh` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsDualMesh/result.png'
</script>

## Before and after

Pick a vertex on the left and follow the surrounding face centers on the right.

<ClientShot command :image-src="viewportImage" file="rsDualMesh-en.png" alt="rsDualMesh · Dual Mesh" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one mesh with mesh wires visible.
2. Confirm and inspect crowded junctions and the new faces along open boundaries.

**Output**: Creates a dual mesh and hides the input.

**Notes**: For diagonal cells try [rsDiamondMesh](./rsDiamondMesh) on the same input.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116403864606637&bvid=BV1DrQ3ByEQz&cid=37507697272&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · Dual Mesh Demonstration Tutorial (Bilibili)"></iframe>
*RsTool · Dual Mesh Demonstration Tutorial (Bilibili)*
