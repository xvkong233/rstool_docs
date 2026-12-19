# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSendToCAD: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/634c5ade-9652-5c0d-8177-25afa3877d87.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/634c5ade-9652-5c0d-8177-25afa3877d87.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSendToCAD · Send Model to CAD

> [rsMenu](./rsMenu) → **Assist** → Send Model to CAD

[← Back to command index](/en/commands/)

**Function**: Send selected objects at physical scale to a specific CAD drawing. Verify the drawing and window if several are open.

**Run**: Enter `rsSendToCAD` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsSendToCAD/example.svg'
</script>

## Worked example

Send a line of known length and measure it in CAD before transferring the full drawing.

<ClientShot command :image-src="viewportImage" file="rsSendToCAD-en.png" alt="rsSendToCAD · Send Model to CAD" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Activate the destination drawing in CAD. Check Rhino model units and the drawing’s INSUNITS before sending.
2. If several instances are open, choose by window title and process ID. Esc cancels. If an update prevents sending, save and reopen CAD as prompted, then run the command again.
3. Use the preselection or pick objects when prompted. Check the batch ID and reported drawing in Rhino. Keep that drawing active until receipt.

**Output**: Send selected objects at real-world scale to AutoCAD or ZWCAD 2026. Choose a receiving instance when several are open.

**Notes**:

## First installation and receipt

The command checks the CAD companion. If files are in use, save and fully close the corresponding CAD application, run the command once to update, then reopen the target drawing and send. A companion update alone sends no geometry.

## When nothing arrives in CAD

Automatic receipt stays bound to the instance and drawing most recently reported at send time. Switch back to that drawing and check the companion is loaded. If a regular DWG is queued, run `rsCadReceivePending` in the destination drawing in **CAD**. Manual receipt claims the earliest eligible batch, possibly for another target. Check the queue first. The [same command in Rhino](./rsCadReceivePending) receives in the opposite direction.

## Units and conversion

Ordinary geometry uses DWG 2018. Check layers, text and dimensions after transfer. [Wipeouts](./rsWipeout) require a compatible online receiver. For DWG visibility states see [Import Dynamic DWG Blocks](./rsImportDynamicDwg).
