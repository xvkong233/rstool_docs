# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPickMaterial: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/eb4114bd-e408-5843-a06f-8e9f8fd1212b.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/eb4114bd-e408-5843-a06f-8e9f8fd1212b.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPickMaterial · Pick Material

> [rsMenu](./rsMenu) → **Material** → Pick Material

[← Back to command index](/en/commands/)

**Function**: Click a wood panel in the viewport to find its render material without searching through similar finishes.

**Run**: Enter `rsPickMaterial` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsPickMaterial/example.svg'
</script>

## Worked example

The orange pick point identifies the Oak finish shown on the right. Continue editing in the material panel.

<ClientShot command :image-src="viewportImage" file="rsPickMaterial-en.png" alt="rsPickMaterial · Pick Material" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Click the surface directly. Zoom in to pick the right member of a block with multiple materials.
2. Check the name on the command line. When available, the render material opens in the editor.

**Output**: Locates the material under the cursor and keeps the prior selection.

**Notes**: Default or legacy materials without a render counterpart may not open. Use [rsPaintBucket](./rsPaintBucket) to apply a sample elsewhere.
