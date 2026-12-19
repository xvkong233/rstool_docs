# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsStairDupEdge · Duplicate 3D stair edges

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Copy the 3D edges of a 3D stair as guides for placement or lofting.

**Run**: Enter `rsStairDupEdge` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsStairDupEdge/example.svg'
</script>

## Worked example

Orange indicates 3D edges available to copy. For projected linework use [Make2D](./rsStairMake2D).

<ClientShot command :image-src="viewportImage" file="rsStairDupEdge-en.png" alt="rsStairDupEdge · Duplicate 3D stair edges" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Leave point or subobject selection and select the entire 3D stair.
2. Follow the DupEdge prompts, then inspect the position of the resulting curves in a 3D view.

**Output**: Extract edges from the 3D stair for lofts, alignment or detailing.

**Notes**: The parametric object stays editable. Repeat the operation after design changes to update the drawing.
