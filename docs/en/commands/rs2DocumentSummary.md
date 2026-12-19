# <span class="rstool-command-icon rstool-command-icon--heading" title="rs2DocumentSummary: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/460013ae-90da-5410-ba9c-938fc9bb373f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/460013ae-90da-5410-ba9c-938fc9bb373f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rs2DocumentSummary · Current Document Summary

> [rsMenu](./rsMenu) → **2.0 & Toolbars** → Current Document Summary

[← Back to command index](/en/commands/)

**Function**: Check the file name, document ID, object count and units before sending a model.

**Run**: Enter `rs2DocumentSummary` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rs2DocumentSummary/example.svg'
</script>

## Worked example

The illustration compares two files with different units. Each run reports only the active document.

<ClientShot command :image-src="viewportImage" file="rs2DocumentSummary-en.png" alt="rs2DocumentSummary · Current Document Summary" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Activate the intended document before running the command. Check the filename and units before sending a model.
2. Read the result in the Rhino command history.

**Output**: Read the document serial, file name, object count and model units to identify the active file.

**Notes**: For troubleshooting, see [Install and Connect](./installation/).
