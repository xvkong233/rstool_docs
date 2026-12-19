# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPaste: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ba63b5e7-477c-5ab6-83e7-91be4572ee1a.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ba63b5e7-477c-5ab6-83e7-91be4572ee1a.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPaste · Paste with Origin

> [rsMenu](./rsMenu) → **Assist** → Paste with Origin

[← Back to command index](/en/commands/)

**Function**: Place the objects from the latest rsCopy. The copied reference aligns with the point you choose.

**Run**: Enter `rsPaste` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsPaste/example.svg'
</script>

## Worked example

Set the reference with [rsCopy](./rsCopy) first. Check both files’ units.

<ClientShot command :image-src="viewportImage" file="rsPaste-en.png" alt="rsPaste · Paste with Origin" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Open the target document and run the command.
2. Move the pointer to preview and snap to the destination.
3. Check layers and block instances. Measure a known length to verify units.

**Output**: Paste objects from the clipboard into the document based on reference points and automatically rebuild block definitions, layers and materials
