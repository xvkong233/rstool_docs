# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsStairToGeometry · Stair to Geometry

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Convert a parametric 3D stair to ordinary Brep geometry. This removes the parametric original, so keep a copy if needed.

**Run**: Enter `rsStairToGeometry` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsStairToGeometry/example.svg'
</script>

## Worked example

The left object has parametric controls. The right result is ready for direct editing with Rhino tools.

<ClientShot command :image-src="viewportImage" file="rsStairToGeometry-en.png" alt="rsStairToGeometry · Stair to Geometry" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run rsStairToGeometry and select one or more parametric 3D stairs.
2. Confirm; use Undo to recover parametric objects.

**Output**: Ordinary stair Brep components.

**Notes**: Retains placement, layers, groups, user properties, and part appearance. Open handrail Breps are not forcibly closed. Ordinary geometry no longer supports stair parameter editing.
