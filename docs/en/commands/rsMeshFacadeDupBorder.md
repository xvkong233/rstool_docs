# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsMeshFacadeDupBorder · Duplicate mesh facade borders

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Copy exposed borders of the mesh facade for trims or alignment.

**Run**: Enter `rsMeshFacadeDupBorder` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsMeshFacadeDupBorder/example.svg'
</script>

## Worked example

This example uses a continuous open surface. For interior edges use [DupEdge](./rsMeshFacadeDupEdge).

<ClientShot command :image-src="viewportImage" file="rsMeshFacadeDupBorder-en.png" alt="rsMeshFacadeDupBorder · Duplicate mesh facade borders" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Leave point or subobject selection and select the entire mesh facade.
2. Complete DupBorder. Closed units may have no naked edges. Use [DupEdge](./rsMeshFacadeDupEdge) for component edges.

**Output**: Extract open borders of the mesh facade as curves for openings and trim.

**Notes**: The parametric object stays editable. Repeat the operation after design changes to update the drawing.
