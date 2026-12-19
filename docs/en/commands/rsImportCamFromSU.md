# <span class="rstool-command-icon rstool-command-icon--heading" title="rsImportCamFromSU: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b9293776-c4dc-563e-b51d-a3c03115e25a.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b9293776-c4dc-563e-b51d-a3c03115e25a.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsImportCamFromSU · Import Camera From SU

> [rsMenu](./rsMenu) → **View** → Import Camera From SU

[← Back to command index](/en/commands/)

**Function**: Bring a SketchUp camera into the active Rhino viewport to compare the same composition.

**Run**: Enter `rsImportCamFromSU` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsImportCamFromSU/example.svg'
</script>

## Worked example

Install the [SketchUp sync extension](./rsSendToSU) first. Align the two model origins and orientations.

<ClientShot command :image-src="viewportImage" file="rsImportCamFromSU-en.png" alt="rsImportCamFromSU · Import Camera From SU" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. In SketchUp frame the view and use Copy Camera to Rhino in the sync extension.
2. Activate the Rhino destination viewport and run this command.
3. Review projection and framing. Compare viewport aspect ratios if one image is cropped.

**Output**: Updates the current camera.

**Notes**: The shared camera file is checked first, with the clipboard as fallback. Copy again from SketchUp if the view is stale.
