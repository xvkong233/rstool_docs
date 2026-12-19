# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCadXref: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/2341f7f2-6ce6-53d8-8a54-0ca897c13752.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/2341f7f2-6ce6-53d8-8a54-0ca897c13752.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCadXref · CAD External Reference

> [rsMenu](./rsMenu) → **Assist** → CAD External Reference

[← Back to command index](/en/commands/)

**Function**: Clip a DWG or DXF background into Rhino, retain the external reference and manually refresh after revisions.

**Run**: Enter `rsCadXref` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsCadXref/example.svg'
</script>

## Worked example

Use a closed polyline as the extent. Change the boundary to reclip or detach to retain an ordinary block.

<ClientShot command :image-src="viewportImage" file="rsCadXref-en.png" alt="rsCadXref · CAD External Reference" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Draw a closed planar polyline. Concave corners are fine. Avoid self-intersections, holes and duplicate tiny edges.
2. Press Enter for Link, pick the drawing, specify its source units and select the boundary. Both originals are kept.
3. Move the orange boundary or edit its vertices to reclip. After saving edits in CAD, select the block or its orange boundary and run Refresh.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Refresh | Refresh | option |  |  | Read the stored source using its saved units and update the clipped contents. |
| Change path | Change path | option |  |  | Locate a moved file and check its units. |
| Edit boundary | Edit boundary | option |  |  | Change the clipping area. A copied reference can have its own boundary. |
| Detach | Detach | option |  |  | Remove the link and control boundary while keeping the ordinary block. |

**Output**: Clip DWG or DXF model space to a working area and bring it into Rhino as a refreshable block.

**Notes**: Refresh manually after edits to the source file. Detach to keep a fixed copy of the current block.
