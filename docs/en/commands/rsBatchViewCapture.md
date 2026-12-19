# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBatchViewCapture: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/674b0502-6065-5b17-bc7b-a2e050dc5770.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/674b0502-6065-5b17-bc7b-a2e050dc5770.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBatchViewCapture · Batch View Capture

> [rsMenu](./rsMenu) → **View** → Batch View Capture

[← Back to command index](/en/commands/)

**Function**: Export one PNG per named view for a set of camera angles of the same proposal.

**Run**: Enter `rsBatchViewCapture` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsBatchViewCapture/example.svg'
</script>

## Worked example

This cycles through camera views. For saved scene states use [rsBatchSnapshotCapture](./rsBatchSnapshotCapture).

<ClientShot command :image-src="viewportImage" file="rsBatchViewCapture-en.png" alt="rsBatchViewCapture · Batch View Capture" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Save the named views to capture, then choose an output folder.
2. Review the image count, automatic renaming and restoration scope before exporting PNGs.
3. Completed images remain on disk if interrupted. Check the final count.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Export folder | ExportFolder | folder | None | any local path | Dialog Options: Folder Selector Specify output directory for all named view PNGs |

**Output**: Batch export all named views as PNG images to the specified folder

**Notes**: The command tries to restore the original view on exit. Check the view if restoration was incomplete.
