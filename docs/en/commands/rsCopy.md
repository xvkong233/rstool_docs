# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCopy: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/bd2e6661-e556-5292-958e-0da90ad05adf.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/bd2e6661-e556-5292-958e-0da90ad05adf.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCopy · Copy with Origin

> [rsMenu](./rsMenu) → **Assist** → Copy with Origin

[← Back to command index](/en/commands/)

**Function**: Copy objects with a reference such as a column foot or grid intersection for precise placement in another file.

**Run**: Enter `rsCopy` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsCopy/example.svg'
</script>

## Worked example

Orange marks the shared reference. Continue with [rsPaste](./rsPaste).

<ClientShot command :image-src="viewportImage" file="rsCopy-en.png" alt="rsCopy · Copy with Origin" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select objects and snap to the copy reference.
2. Wait for copying to finish, switch documents and run rsPaste.

**Output**: Write the selected object (including layer, material, nested block definition) and reference point to the RsTool local temporary clipboard for use by rsPaste
