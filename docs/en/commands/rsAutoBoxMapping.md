# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAutoBoxMapping: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/54bda5ce-c4c9-5793-85b3-8f1a2799a45d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/54bda5ce-c4c9-5793-85b3-8f1a2799a45d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAutoBoxMapping · Auto Box Mapping

> [rsMenu](./rsMenu) → **Material** → Auto Box Mapping

[← Back to command index](/en/commands/)

**Function**: Set a consistent texture scale on walls, columns or panels. Increase mapping size for larger bricks or rotate the axes to align grain.

**Run**: Enter `rsAutoBoxMapping` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsAutoBoxMapping/example.svg'
</script>

## Worked example

With the same texture and repeat settings, doubling the box size halves the repeats across this wall.

<ClientShot command :image-src="viewportImage" file="rsAutoBoxMapping-en.png" alt="rsAutoBoxMapping · Auto Box Mapping" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select surfaces, polysurfaces, extrusions or meshes and press Enter to preview.
2. Set size first and adjust X, Y and Z rotations. Add a random offset to break up repeated patterns.
3. Inspect in a textured display mode and press Enter to accept.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Size | Size | Number | Initially 1 m | Above tolerance | Enter in document units. |
| Rotation X / Y / Z | Rotation X / Y / Z | Number | 0° | Degrees | Rotate about the local mapping axes in sequence. |
| Random offset | Random offset | Number | 0 | ≥ 0 | Shifts the mapping origin without moving geometry. |

**Output**: Writes box mapping to texture channel 1.

**Notes**: Preview axes are omitted above 200 objects. Check the texture channel and repeats if the material looks unchanged.
