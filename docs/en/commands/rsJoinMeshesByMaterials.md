# <span class="rstool-command-icon rstool-command-icon--heading" title="rsJoinMeshesByMaterials: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/aec84ebe-7904-58ad-be75-3893aa4dabfc.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/aec84ebe-7904-58ad-be75-3893aa4dabfc.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsJoinMeshesByMaterials · Join Meshes By Materials

> [rsMenu](./rsMenu) → **Mesh** → Join Meshes By Materials

[← Back to command index](/en/commands/)

**Function**: Consolidate loose meshes by material. Combine a set of glass panes while leaving their frames separately selectable.

**Run**: Enter `rsJoinMeshesByMaterials` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsJoinMeshesByMaterials/example.svg'
</script>

## Worked example

Color represents material and dashed outlines show selectable objects. The pieces keep their positions.

<ClientShot command :image-src="viewportImage" file="rsJoinMeshesByMaterials-en.png" alt="rsJoinMeshesByMaterials · Join Meshes By Materials" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select some meshes or choose the entire document to process all editable meshes.
2. Keep the same-layer rule unless you need matches across layers.
3. Review source, output and cross-layer counts before confirming the merge. Press Esc to exit.

**Output**: Each matching group is replaced with one mesh. Singletons stay unchanged.

**Notes**: Each result inherits the first valid member’s layer, groups and attributes. Check whether you still need separate layer controls before merging across layers. Seams are not welded.
