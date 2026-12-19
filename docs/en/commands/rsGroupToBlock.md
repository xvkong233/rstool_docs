# <span class="rstool-command-icon rstool-command-icon--heading" title="rsGroupToBlock: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/4cd43346-0c7e-5fc2-8947-8fc359ab6542.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/4cd43346-0c7e-5fc2-8947-8fc359ab6542.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsGroupToBlock · Group To Block

> [rsMenu](./rsMenu) → **Block** → Group To Block

[← Back to command index](/en/commands/)

**Function**: Convert all groups in the current model to blocks, starting with inner groups. Save a separate copy before this document-wide change.

**Run**: Enter `rsGroupToBlock` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsGroupToBlock/example.svg'
</script>

## Worked example

Dashes show group membership. Green frames indicate the resulting block levels.

<ClientShot command :image-src="viewportImage" file="rsGroupToBlock-en.png" alt="rsGroupToBlock · Group To Block" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Return to model space and check groups for hidden, locked or referenced members.
2. Run the command and read the conversion result or any reason for rejection.
3. Check nesting and placement before saving.

**Output**: Organizes grouped members into block instances with nested levels.

**Notes**: Resolve any unsupported members identified in the prompt.
