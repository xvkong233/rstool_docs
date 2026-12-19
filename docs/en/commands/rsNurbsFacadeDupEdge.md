# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsNurbsFacadeDupEdge · Duplicate NURBS facade edges

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Copy the 3D edges of a NURBS facade as guides for placement or lofting.

**Run**: Enter `rsNurbsFacadeDupEdge` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsNurbsFacadeDupEdge/example.svg'
</script>

## Worked example

Orange indicates 3D edges available to copy. For projected linework use [Make2D](./rsNurbsFacadeMake2D).

<ClientShot command :image-src="viewportImage" file="rsNurbsFacadeDupEdge-en.png" alt="rsNurbsFacadeDupEdge · Duplicate NURBS facade edges" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Leave point or subobject selection and select the entire NURBS facade.
2. Follow the DupEdge prompts, then inspect the position of the resulting curves in a 3D view.

**Output**: Extract edges from the NURBS facade for lofts, alignment or detailing.

**Notes**: The parametric object stays editable. Repeat the operation after design changes to update the drawing.
