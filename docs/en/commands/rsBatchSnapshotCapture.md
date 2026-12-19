# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBatchSnapshotCapture: right-click the rsBatchViewCapture button" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/674b0502-6065-5b17-bc7b-a2e050dc5770.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/674b0502-6065-5b17-bc7b-a2e050dc5770.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBatchSnapshotCapture · Batch Snapshot Capture

> [rsMenu](./rsMenu) → **View** → Batch Snapshot Capture

[← Back to command index](/en/commands/)

> Right-click the [rsBatchViewCapture](./rsBatchViewCapture) toolbar button to run this command. The two commands share the visible button icon.

**Function**: Restore and capture each Rhino snapshot. The model may stay in the last restored state after completion or interruption.

**Run**: Enter `rsBatchSnapshotCapture` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsBatchSnapshotCapture/example.svg'
</script>

## Worked example

Save the current state first. If only the camera changes use [rsBatchViewCapture](./rsBatchViewCapture).

<ClientShot command :image-src="viewportImage" file="rsBatchSnapshotCapture-en.png" alt="rsBatchSnapshotCapture · Batch Snapshot Capture" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Save the snapshots to capture, then choose an output folder.
2. Review the image count, automatic renaming and restoration scope before exporting PNGs.
3. Completed images remain on disk if interrupted. Check the final count.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Export folder | ExportFolder | folder | None | any local path | Dialog Options: Folder Selector Specify Output Directory for All Snapshot PNGs |

**Output**: Batch export all snapshots as PNG images to a specified folder

**Notes**: A snapshot can change the view and model state. Check the model after completion or interruption because the last restored snapshot may remain active.
