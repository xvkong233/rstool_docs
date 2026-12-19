# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSendToMaya: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/34f12816-446c-5d54-af70-b9efdb19b2b2.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/34f12816-446c-5d54-af70-b9efdb19b2b2.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSendToMaya · Send Model to Maya

> [rsMenu](./rsMenu) → **SubD Assist** → Send Model to Maya

[← Back to command index](/en/commands/)

**Function**: Send Rhino objects to Maya with an optional named view, or transfer only the current camera.

**Run**: Enter `rsSendToMaya` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsSendToMaya/example.svg'
</script>

## Worked example

The example sends geometry and View 01 together. Clear the selection before starting for camera-only transfer.

<ClientShot command :image-src="viewportImage" file="rsSendToMaya-en.png" alt="rsSendToMaya · Send Model to Maya" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. For geometry only, preselect the objects and run the command. If named views exist, press Enter at the content prompt.
2. For a saved view, choose Named View and enter its number.
3. For just the camera, switch to a model viewport, clear the selection and choose Camera at the object prompt.

**Output**: Sends to the most recently active online Maya session. If none is online, the transfer queues until Maya starts with the receiver loaded.

**Notes**: Check the command line for delivery, queue or module installation messages. For the reverse direction use [rsCopyMayaToRhino](./rsCopyMayaToRhino).
