# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsCadReceivePending · Receive Pending CAD Transfer

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Check for queued CAD batches if the geometry you sent has not appeared in Rhino.

**Run**: Enter `rsCadReceivePending` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsCadReceivePending/example.svg'
</script>

## Worked example

Data flows from CAD to Rhino. Activate the destination file and check units at both ends.

<ClientShot command :image-src="viewportImage" file="rsCadReceivePending-en.png" alt="rsCadReceivePending · Receive Pending CAD Transfer" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Send objects using the RSTool transfer tools in CAD and wait for the send to finish.
2. Activate the destination Rhino document, run rsCadReceivePending, and allow idle-time reception after the command ends.
3. Check the received-object count and transfer ID. An empty queue is reported explicitly.

**Output**: Manually check CAD-to-Rhino transfer batches and import a pending batch into the active Rhino document.

**Notes**: Run this in Rhino for CAD → Rhino reception; the identically named CAD-side command receives in the opposite application. Automatic checks normally handle reception, while this command requests a manual check. It cannot fetch objects CAD has not sent. Valid source and destination units are required and unit conversion is applied. A batch already received by the same document is not imported twice. Format conversion can change object counts, so inspect layers, annotations, and geometry. For the other direction, see [rsSendToCAD](./rsSendToCAD). No settings dialog is required.
