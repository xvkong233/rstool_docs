# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAssignRandomMaterialToLayers: right-click the rsAssignRandomColorToLayer button" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/45264b3e-3ce6-501d-825b-b1e13e190fce.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/45264b3e-3ce6-501d-825b-b1e13e190fce.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAssignRandomMaterialToLayers · Assign Random Material To Layers

> [rsMenu](./rsMenu) → **Layer** → Assign Random Material To Layers

[← Back to command index](/en/commands/)

> Right-click the [rsAssignRandomColorToLayer](./rsAssignRandomColorToLayer) toolbar button to run this command. The two commands share the visible button icon.

**Function**: Distinguish masses in rendered views by creating a randomly colored material for each unassigned local layer.

**Run**: Enter `rsAssignRandomMaterialToLayers` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsAssignRandomMaterialToLayers/example.svg'
</script>

## Worked example

Dashes indicate empty material slots. A and B gain materials and Frame keeps M1.

<ClientShot command :image-src="viewportImage" file="rsAssignRandomMaterialToLayers-en.png" alt="rsAssignRandomMaterialToLayers · Assign Random Material To Layers" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Review layer material slots. Running the command assigns materials to all eligible local layers.
2. Switch to a rendered view to inspect by-layer objects. Look for names beginning with RM- in Materials.

**Output**: New materials use the full layer path in their names. Existing assignments stay unchanged.

**Notes**: Direct object assignments remain in effect. For display colors only, use [rsAssignRandomColorToLayer](./rsAssignRandomColorToLayer).
