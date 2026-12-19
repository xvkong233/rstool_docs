# <span class="rstool-command-icon rstool-command-icon--heading" title="rsHatchPlanarSurfaces: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c78eca67-6b48-51fe-992a-f0154e9d56a8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c78eca67-6b48-51fe-992a-f0154e9d56a8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsHatchPlanarSurfaces · Hatch Planar Surfaces

> [rsMenu](./rsMenu) → **Drafting** → Hatch Planar Surfaces

[← Back to command index](/en/commands/)

**Function**: Turn planar faces into solid hatches for section poche. Fully converted sources are deleted by default. Turn off source deletion first to retain the modelling surfaces.

**Run**: Enter `rsHatchPlanarSurfaces` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsHatchPlanarSurfaces/example.svg'
</script>

## Worked example

Check that the hatch respects the inner loop of a slab opening.

<ClientShot command :image-src="viewportImage" file="rsHatchPlanarSurfaces-en.png" alt="rsHatchPlanarSurfaces · Hatch Planar Surfaces" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select surfaces or polysurfaces and check the deletion toggle.
2. Confirm and inspect the openings and any retained source objects.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Delete source | Delete source | Option | Yes | Yes / No | Only delete a source after all its faces convert. |

**Output**: Creates solid hatches on the current layer.

**Notes**: Each face is tested separately. A partially converted source stays in the model, for example a part with both flat and curved faces.
