# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAssignRandomColorToLayer: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/45264b3e-3ce6-501d-825b-b1e13e190fce.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/45264b3e-3ce6-501d-825b-b1e13e190fce.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAssignRandomColorToLayer · Assign Random Color To Layer

> [rsMenu](./rsMenu) → **Layer** → Assign Random Color To Layer

[← Back to command index](/en/commands/)

**Function**: Give every pure black local layer a random display color to distinguish imported linework.

**Run**: Enter `rsAssignRandomColorToLayer` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsAssignRandomColorToLayer/example.svg'
</script>

## Worked example

A and B start black. Frame is already orange and keeps its color.

<ClientShot command :image-src="viewportImage" file="rsAssignRandomColorToLayer-en.png" alt="rsAssignRandomColorToLayer · Assign Random Color To Layer" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Review layer colors first. Intentionally black layers qualify too.
2. Run the command and check objects with by-layer display colors in wireframe or shaded view.

**Output**: Randomizes black local layer colors while preserving other colors and materials.

**Notes**: Check the object color source if nothing changes. For render materials, use [rsAssignRandomMaterialToLayers](./rsAssignRandomMaterialToLayers).
