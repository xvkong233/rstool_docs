# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsColumnDupEdge · Duplicate parametric column edges

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Copy the 3D edges of a column as guides for placement or lofting.

**Run**: Enter `rsColumnDupEdge` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsColumnDupEdge/example.svg'
</script>

## Worked example

Orange indicates 3D edges available to copy. For projected linework use [Make2D](./rsColumnMake2D).

<ClientShot command :image-src="viewportImage" file="rsColumnDupEdge-en.png" alt="rsColumnDupEdge · Duplicate parametric column edges" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Leave point or subobject selection and select the entire column.
2. Follow the DupEdge prompts, then inspect the position of the resulting curves in a 3D view.

**Output**: Extract edges from the parametric column for lofts, alignment or detailing.

**Notes**: The parametric object stays editable. Repeat the operation after design changes to update the drawing.
