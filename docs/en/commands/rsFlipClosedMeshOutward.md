# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFlipClosedMeshOutward: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7e7795ad-11a5-530b-92f8-11c573999e68.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7e7795ad-11a5-530b-92f8-11c573999e68.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFlipClosedMeshOutward · Flip Closed Mesh Outward

> [rsMenu](./rsMenu) → **Mesh** → Flip Closed Mesh Outward

[← Back to command index](/en/commands/)

**Function**: Correct inward-facing shells across a selection of closed meshes.

**Run**: Enter `rsFlipClosedMeshOutward` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsFlipClosedMeshOutward/example.svg'
</script>

## Worked example

Imagine a sealed box. The arrows represent normals and should point outside as on the right.

<ClientShot command :image-src="viewportImage" file="rsFlipClosedMeshOutward-en.png" alt="rsFlipClosedMeshOutward · Flip Closed Mesh Outward" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select the meshes to inspect.
2. Press Enter to check each connected shell of each valid closed mesh.
3. Spot-check with Dir, particularly on disconnected pieces.

**Output**: Corrected shells are reassembled in place. Open meshes are skipped.

**Notes**: Unify inconsistent face normals first. Repair holes separately.
