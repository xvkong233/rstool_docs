# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWall2DProperties: right-click the rsWall button" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/5bdc5dd8-c655-5558-81ce-4212e1c6f673.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/5bdc5dd8-c655-5558-81ce-4212e1c6f673.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWall2DProperties · Plan Wall Properties

> [rsMenu](./rsMenu) → **Architecture** → Plan Wall Properties

[← Back to command index](/en/commands/)

> Right-click the [rsWall](./rsWall) toolbar button to run this command. The two commands share the visible button icon.

**Function**: Change the thickness of several 2D walls together when revising a plan.

**Run**: Enter `rsWall2DProperties` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsWall2DProperties/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsWall2DProperties-en.png" alt="rsWall2DProperties · Plan Wall Properties" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select the 2D walls to update and press Enter.
2. Enter the new thickness in the Rhino command line using the current model units.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Thickness | Thickness | Length |  | Model units | Enter the new thickness for all selected 2D walls. |

**Output**: Updates the selected walls and their junctions using the new thickness.

**Notes**: Use this command when several walls should share a thickness. For a wall’s representation and other settings, select it and open Rhino Properties. Create walls with [rsWall](/en/commands/rsWall).

For a 120 mm partition, enter 120 in millimetres or 0.12 in metres. To change hatching as well, use Edit walls in the 2D mode of [rsWall](./rsWall).
