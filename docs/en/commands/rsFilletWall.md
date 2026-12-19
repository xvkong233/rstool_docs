# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFilletWall: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/235b87f0-d3c0-5824-b8e6-cfdfa13cf26d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/235b87f0-d3c0-5824-b8e6-cfdfa13cf26d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFilletWall · Fillet Wall Corners

> [rsMenu](./rsMenu) → **Architecture** → Fillet Wall Corners

[← Back to command index](/en/commands/)

**Function**: Fillet two straight walls of the same dimension, or connect them with zero radius.

**Run**: Enter `rsFilletWall` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsFilletWall/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsFilletWall-en.png" alt="rsFilletWall · Fillet Wall Corners" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick the retained side of each wall.
2. Enter the radius at the wall axis. For a 1 m centreline radius in a millimetre file, enter 1000. Use 0 for a sharp corner.

## Example output

![rsFilletWall Corner results: Two smart walls are chamfered by arcs at the corners, white model rendering under Rhino 8 perspective viewport](../../assets/rsFilletWall/image1.png)
*Arc chamfering result of rsFilletWall (After): White model rendering under Rhino 8 perspective viewport (without UI panel), two smart walls with the same thickness complete a smooth transition at the lower right corner of the foreground - the outer facade of the wall forms an obvious arc corner, and the thickness direction of the wall also pours out equal radius fillets simultaneously; the top surface of the left wall, the top surface of the right wall and the background floor grid are all light gray (Rhino Default working plane and ground grid), the red X-axis mark and the "Perspective" viewport label are visible in the upper left corner*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Axis radius | Radius | double | Picked | ≥0 | Zero connects directly; positive values create a fillet wall. |

**Output**: Updated smart walls and associated objects.

**Notes**: Nonzero radii require equal widths; 3D also requires equal height and base elevation. Zero radius allows unequal widths. Legacy rsFilletWall2D is merged.

The unified entry uses the actual dimension of selected walls and rejects mixed dimensions.

Images or videos may show the old interface. For 2.0, follow the entries, modes, and parameter descriptions on this page.
