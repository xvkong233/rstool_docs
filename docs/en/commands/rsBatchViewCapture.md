# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBatchViewCapture: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/674b0502-6065-5b17-bc7b-a2e050dc5770.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/674b0502-6065-5b17-bc7b-a2e050dc5770.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBatchViewCapture · Batch view capture

> Module: Views & Documentation / Views & Cameras

[← Back to command index](/en/commands/)

**Function**: Batch export all named views as PNG images to the specified folder

**Run**: Enter `rsBatchViewCapture` in the Rhino command line (opens a settings window).

**Workflow**:

1. Save the named views to capture, then choose an output folder.
2. Review the image count, automatic renaming and restoration scope before exporting PNGs.
3. Completed images remain on disk if interrupted. Check the final count.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Export folder | ExportFolder | folder | None | any local path | Dialog Options: Folder Selector Specify output directory for all named view PNGs |

**Notes**: The command tries to restore the original view on exit. Check the view if restoration was incomplete.
