# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPurgeDynamicComponentCache: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3a39e93d-72d3-5765-acfa-4615002de852.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3a39e93d-72d3-5765-acfa-4615002de852.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPurgeDynamicComponentCache · Purge Dynamic Component Cache

> [rsMenu](./rsMenu) → **Dynamic Components** → Purge Dynamic Component Cache

[← Back to command index](/en/commands/)

**Function**: Changing widths, heights or array counts can leave unused component definitions. This command removes obsolete versions.

**Run**: Enter `rsPurgeDynamicComponentCache` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsPurgeDynamicComponentCache/example.svg'
</script>

## Worked example

Both instances still need A. Only the unused variant B is eligible.

<ClientShot command :image-src="viewportImage" file="rsPurgeDynamicComponentCache-en.png" alt="rsPurgeDynamicComponentCache · Purge Dynamic Component Cache" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run in the document to clean. No geometry selection is needed.
2. Review counts for unused variants, source parts and obsolete unit indices.

**Output**: Removes unused component data while retaining referenced definitions.

**Notes**: Use Rhino Undo to restore the change. A zero count means no eligible entries were removed.
