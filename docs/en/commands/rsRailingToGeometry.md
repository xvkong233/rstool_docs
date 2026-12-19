# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRailingToGeometry: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/4ff940d5-01c9-594e-b034-46b6ef7f2b6f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/4ff940d5-01c9-594e-b034-46b6ef7f2b6f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRailingToGeometry · Convert Railing to Geometry

> [rsMenu](./rsMenu) → **Architecture** → Convert Railing to Geometry

[← Back to command index](/en/commands/)

**Function**: Convert a parametric railing to closed Breps for cutting posts, editing panels or exchanging geometry. Conversion deletes the source railing. Copy it first if you need to retain parameters.

**Run**: Enter `rsRailingToGeometry` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsRailingToGeometry/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsRailingToGeometry-en.png" alt="rsRailingToGeometry · Convert Railing to Geometry" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one or more parametric rsRailing objects and run rsRailingToGeometry.
2. Outputs all members of the applied design as ordinary closed Breps and removes the parametric sources.
3. Use Rhino solid-editing tools on the converted result. One Undo restores the parametric railings.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Source | Source | object | Existing parametric object | rsRailing | Reads the applied, saved design rather than uncommitted preview changes. |
| Source handling | Source handling | action | Remove parametric source | Single-step Undo / Redo | Outputs complete ordinary members and removes the parametric source. Parameter editing is no longer available on converted geometry. |

**Output**: Complete ordinary closed Brep members, preserving placement, layers, grouping, user properties, member colors, and transparency.

**Notes**: The Properties button Convert to Ordinary Objects performs the same operation. This command supports multiple railings. Converted geometry no longer carries the editable railing recipe, so save a parametric model first if you need it later. For 2D drawings or edge curves, use geometry-reading tools in Properties without conversion. Disabling Create rsRailing Object in the creation window only affects new output; it does not convert existing railings.
