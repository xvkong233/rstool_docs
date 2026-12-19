# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallDetach: right-click the rsWallAttach button" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e21649df-5d5d-5e77-a74a-69e4012b171d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e21649df-5d5d-5e77-a74a-69e4012b171d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallDetach · Detach Walls

> [rsMenu](./rsMenu) → **Architecture** → Detach Walls

[← Back to command index](/en/commands/)

> Right-click the [rsWallAttach](./rsWallAttach) toolbar button to run this command. The two commands share the visible button icon.

**Function**: Release a wall or curtain wall from a slab or surface. When replacing a roof, detach just the top to keep the base attached.

**Run**: Enter `rsWallDetach` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsWallDetach/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsWallDetach-en.png" alt="rsWallDetach · Detach Walls" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select walls or curtain walls previously attached with rsWallAttach.
2. Choose Top, Base or Both in the command line.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| End | End | option |  | Top / Base / Both | Choose Top to keep the base attached. Both detaches the top and the base. |

**Output**: Removes the selected attachments and restores those parts of the pre-attachment profile.

**Notes**: Detaching one end keeps the attachment at the other end. Use [rsWallAttach](/en/commands/rsWallAttach) to fit a different target.
