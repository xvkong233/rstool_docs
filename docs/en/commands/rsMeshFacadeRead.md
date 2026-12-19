# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsMeshFacadeRead · Read mesh facade geometry

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Section, draw or measure the mesh facade while keeping the parametric object editable.

**Run**: Enter `rsMeshFacadeRead` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsMeshFacadeRead/example.svg'
</script>

## Worked example

The diagram uses Section. The table below lists the supported Rhino operations.

<ClientShot command :image-src="viewportImage" file="rsMeshFacadeRead-en.png" alt="rsMeshFacadeRead · Read mesh facade geometry" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose an operation in the command line. Enter defaults to Make2D.
2. Leave point or subobject selection and select the entire mesh facade.
3. Follow the Rhino prompts. For Section and Contour, specify the cutting plane interactively.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Make2D / DupEdge / DupBorder | Make2D / DupEdge / DupBorder | option |  |  | Create 2D projections or extract edges or open borders. |
| Section / Contour / Intersect / Silhouette | Section / Contour / Intersect / Silhouette | option |  |  | Cut one section, create spaced contours, intersect geometry or extract silhouettes. |
| BoundingBox / Area / Volume | BoundingBox / Area / Volume | option |  |  | Get a bounding box, area or volume. Check that geometry is closed before measuring volume. |

**Output**: Project, section, intersect or measure the mesh facade geometry while keeping the original editable.

**Notes**: For linework, go directly to [Make2D](./rsMeshFacadeMake2D), [DupEdge](./rsMeshFacadeDupEdge) or [DupBorder](./rsMeshFacadeDupBorder).
