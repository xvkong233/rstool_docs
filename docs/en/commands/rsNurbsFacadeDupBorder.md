# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsNurbsFacadeDupBorder · Duplicate NURBS facade borders

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Copy exposed borders of the NURBS facade for trims or alignment.

**Run**: Enter `rsNurbsFacadeDupBorder` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsNurbsFacadeDupBorder/example.svg'
</script>

## Worked example

This example uses a continuous open surface. For interior edges use [DupEdge](./rsNurbsFacadeDupEdge).

<ClientShot command :image-src="viewportImage" file="rsNurbsFacadeDupBorder-en.png" alt="rsNurbsFacadeDupBorder · Duplicate NURBS facade borders" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Leave point or subobject selection and select the entire NURBS facade.
2. Complete DupBorder. Closed units may have no naked edges. Use [DupEdge](./rsNurbsFacadeDupEdge) for component edges.

**Output**: Extract open borders of the NURBS facade as curves for openings and trim.

**Notes**: The parametric object stays editable. Repeat the operation after design changes to update the drawing.
