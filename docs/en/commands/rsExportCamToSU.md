# <span class="rstool-command-icon rstool-command-icon--heading" title="rsExportCamToSU: right-click the rsImportCamFromSU button" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b9293776-c4dc-563e-b51d-a3c03115e25a.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b9293776-c4dc-563e-b51d-a3c03115e25a.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsExportCamToSU · Export Camera To SU

> [rsMenu](./rsMenu) → **View** → Export Camera To SU

[← Back to command index](/en/commands/)

> Right-click the [rsImportCamFromSU](./rsImportCamFromSU) toolbar button to run this command. The two commands share the visible button icon.

**Function**: Transfer the active Rhino camera to SketchUp to reuse a composition.

**Run**: Enter `rsExportCamToSU` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsExportCamToSU/example.svg'
</script>

## Worked example

Only the camera transfers. Use [rsSendToSU](./rsSendToSU) to send geometry.

<ClientShot command :image-src="viewportImage" file="rsExportCamToSU-en.png" alt="rsExportCamToSU · Export Camera To SU" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Activate the framed Rhino viewport and run the command.
2. Check the command line, then choose Paste Camera from Rhino in the SketchUp sync extension.

**Output**: Publishes camera data to a local sync file and the clipboard.

**Notes**: If one channel fails, check the pasted camera. Model alignment and aspect ratio both affect the result.
