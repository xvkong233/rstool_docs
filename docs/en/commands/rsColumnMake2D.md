# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsColumnMake2D · Make2D from parametric column

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Project the column into a 2D drawing while retaining the parametric source.

**Run**: Enter `rsColumnMake2D` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsColumnMake2D/example.svg'
</script>

## Worked example

The diagram compares the 3D source and projected lines. Frame the view before running Make2D.

<ClientShot command :image-src="viewportImage" file="rsColumnMake2D-en.png" alt="rsColumnMake2D · Make2D from parametric column" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Set the viewport to the desired projection.
2. Leave point or subobject selection and select the entire column.
3. Check the view and hidden-line settings in Rhino Make2D and generate the linework.

**Output**: Generate a 2D projection of the parametric column for elevations or axonometric drawings.

**Notes**: The parametric object stays editable. Repeat the operation after design changes to update the drawing.
