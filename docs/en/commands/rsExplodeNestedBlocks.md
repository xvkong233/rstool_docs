# <span class="rstool-command-icon rstool-command-icon--heading" title="rsExplodeNestedBlocks: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/dd89ce33-660e-5e57-9cf4-a6d0ba4186b8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/dd89ce33-660e-5e57-9cf4-a6d0ba4186b8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsExplodeNestedBlocks · Explode Nested Blocks

> [rsMenu](./rsMenu) → **Block** → Explode Nested Blocks

[← Back to command index](/en/commands/)

**Function**: Expand outer block containers while retaining leaf blocks. Preselect instances to limit the scope.

**Run**: Enter `rsExplodeNestedBlocks` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsExplodeNestedBlocks/example.svg'
</script>

## Worked example

Without preselection the document is checked. Review the replacement count and retained leaf blocks before confirming.

<ClientShot command :image-src="viewportImage" file="rsExplodeNestedBlocks-en.png" alt="rsExplodeNestedBlocks · Explode Nested Blocks" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select the block instances you want to break apart before running the command.
2. Without a preselection, review the whole-document count. Cancel and select instances to narrow the scope.

**Output**: Explode nested blocks recursively, optionally limiting the operation to preselected instances.

**Notes**: To remove external dependencies while keeping block structure, use [Embed linked blocks](./rsEmbedLinkedBlocks).
