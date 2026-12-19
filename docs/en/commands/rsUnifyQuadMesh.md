# <span class="rstool-command-icon rstool-command-icon--heading" title="rsUnifyQuadMesh: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/5e493588-309a-51c2-983e-8c1518b4ec86.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/5e493588-309a-51c2-983e-8c1518b4ec86.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsUnifyQuadMesh · Unify Quad Mesh

> [rsMenu](./rsMenu) → **Mesh** → Unify Quad Mesh

[← Back to command index](/en/commands/)

**Function**: Reorder connected quads and align their local directions when adjacent face indices jump across a regular grid.

**Run**: Enter `rsUnifyQuadMesh` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsUnifyQuadMesh/example.svg'
</script>

## Worked example

Follow the numbers and arrows. The face list and local vertex order change while the outline stays put.

<ClientShot command :image-src="viewportImage" file="rsUnifyQuadMesh-en.png" alt="rsUnifyQuadMesh · Unify Quad Mesh" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one predominantly quad mesh.
2. Confirm to traverse adjacent quads in each connected region.
3. Inspect neighboring rows in your face-index workflow.

**Output**: Adds a reordered mesh, hides the source and leaves triangles and unvisited faces at the end.

**Notes**: Face indices change. This operation neither quadrangulates triangles nor unwraps texture UVs.
