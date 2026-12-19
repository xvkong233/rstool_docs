# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCopyMayaToRhino: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/926c878b-4ffa-592a-812f-452c0824c52a.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/926c878b-4ffa-592a-812f-452c0824c52a.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCopyMayaToRhino · Copy from Maya to Rhino

> [rsMenu](./rsMenu) → **SubD Assist** → Copy from Maya to Rhino

[← Back to command index](/en/commands/)

**Function**: Bring Maya geometry into Rhino by enabling automatic reception or importing supported Maya clipboard data.

**Run**: Enter `rsCopyMayaToRhino` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsCopyMayaToRhino/example.svg'
</script>

## Worked example

The example converts centimeters to millimeters. Check orientation and measure a known length after import.

<ClientShot command :image-src="viewportImage" file="rsCopyMayaToRhino-en.png" alt="rsCopyMayaToRhino · Copy from Maya to Rhino" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Open the destination Rhino file and choose axes, units and SubD handling in [rsMayaTransferSettings](./rsMayaTransferSettings).
2. Run the command in Rhino to enable reception. An empty clipboard does not prevent subsequent transfers.
3. In Maya with the RSTool sync module loaded, select the model and send it to Rhino. You can include the current camera.

**Output**: Imports geometry into the receiving document. An included camera can update the current model view.

**Notes**: For clipboard import, copy Maya ASCII or supported RSTool data, run the command and review the import options before pressing Enter. A copied file path alone contains no geometry.
