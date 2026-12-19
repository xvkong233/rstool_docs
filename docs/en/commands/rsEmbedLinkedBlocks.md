# <span class="rstool-command-icon rstool-command-icon--heading" title="rsEmbedLinkedBlocks: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/42258e90-2314-5626-8c25-580a4f1dfcab.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/42258e90-2314-5626-8c25-580a4f1dfcab.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsEmbedLinkedBlocks · Embed Linked Blocks

> [rsMenu](./rsMenu) → **Block** → Embed Linked Blocks

[← Back to command index](/en/commands/)

**Function**: Embed directly linked definitions for handover. Other instances sharing the same definition also lose their external link.

**Run**: Enter `rsEmbedLinkedBlocks` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsEmbedLinkedBlocks/example.svg'
</script>

## Worked example

Check source accessibility and review affected definitions and instances.

<ClientShot command :image-src="viewportImage" file="rsEmbedLinkedBlocks-en.png" alt="rsEmbedLinkedBlocks · Embed Linked Blocks" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Check source files are available and preselect directly linked instances. Clear the selection to inspect the entire document.
2. Review the definitions, source paths and affected instance counts, then confirm.
3. Check any failures and remaining links before saving.

**Output**: Embed linked definitions in the model for delivery while retaining block structure.

**Notes**: Embedding affects the shared definition. Picking a single instance can also change the link for unselected instances.
