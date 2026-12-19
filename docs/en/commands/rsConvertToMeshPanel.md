# <span class="rstool-command-icon rstool-command-icon--heading" title="rsConvertToMeshPanel: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/28ca6377-7182-5400-9695-449b2ce6df68.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/28ca6377-7182-5400-9695-449b2ce6df68.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsConvertToMeshPanel · Convert NURBS Units to Mesh Units

> [rsMenu](./rsMenu) → **Facade** → Convert NURBS Units to Mesh Units

[← Back to command index](/en/commands/)

**Function**: Connect the outer corners of surface panels into lightweight meshes for further tiling.

**Run**: Enter `rsConvertToMeshPanel` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsConvertToMeshPanel/result.png'
</script>

## Before and after

Starting with 59 panels from [rsTesselateNurbs](./rsTesselateNurbs), this example produces 59 separate meshes. Colors highlight the triangular pieces along the border.

<ClientShot command :image-src="viewportImage" file="rsConvertToMeshPanel-en.png" alt="rsConvertToMeshPanel · Convert NURBS Units to Mesh Units" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select surfaces or polysurfaces and press Enter.
2. Inspect mesh wires. Triangles and quads become single faces. Larger polygons become Ngons built from triangles.

**Output**: Groups the output mesh panels and hides the inputs.

**Notes**: Only outer edge endpoints are used. Holes and curved edges are not reproduced in full. Subdivide strongly curved areas before conversion.
