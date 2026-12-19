# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSectionBoxToggle: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/46422bca-0f24-5f9c-9053-1c538e711fbc.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/46422bca-0f24-5f9c-9053-1c538e711fbc.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSectionBoxToggle · Toggle Section Box

> [rsMenu](./rsMenu) → **Assist** → Toggle Section Box

[← Back to command index](/en/commands/)

**Function**: Turn clipping off to see the full building, then restore the same box size and position.

**Run**: Enter `rsSectionBoxToggle` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsSectionBoxToggle/example.svg'
</script>

## Worked example

Orange means enabled and grey means disabled. Select a single box to toggle it independently.

<ClientShot command :image-src="viewportImage" file="rsSectionBoxToggle-en.png" alt="rsSectionBoxToggle · Toggle Section Box" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run rsSectionBoxToggle from the command line
2. Select the Section Box to temporarily close or restore sectioning (click or frame to select the main control box, pre-selection before running is supported, and multiple selections are possible)
3. The command automatically determines: as long as there are still enabled ones in the selection, they will be closed this time; if all the selections are closed and run again, they will be restored uniformly.
4. The color of the main control box switches with the status (enabled = orange, closed = gray), and the cross-section display is updated in real time.

**Output**: Do not change the geometry: only toggle the Section Box section display on/off, the main control box object remains (can still be moved, rotated, scaled, copied and undone)

**Notes**: Create a box with [rsSectionBox](./rsSectionBox) first. Turning clipping off keeps the control box, so you can restore the view without redrawing its bounds.
