# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsMeshFacadeDupEdge · Duplicate mesh facade edges

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Copy every mesh topology edge, including interior edges, as individual lines.

**Run**: Enter `rsMeshFacadeDupEdge` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsMeshFacadeDupEdge/example.svg'
</script>

## Worked example

Diagonals are included. For openings and outer edges use [DupBorder](./rsMeshFacadeDupBorder).

<ClientShot command :image-src="viewportImage" file="rsMeshFacadeDupEdge-en.png" alt="rsMeshFacadeDupEdge · Duplicate mesh facade edges" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Leave point or subobject selection and select the entire mesh facade.
2. Run the command and inspect the interior edges and lines around openings.

**Output**: Extract all mesh topology edges, including internal edges, as straight segments.

**Notes**: The parametric object stays editable. Repeat the operation after design changes to update the drawing.
