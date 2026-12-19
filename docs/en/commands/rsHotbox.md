# <span class="rstool-command-icon rstool-command-icon--heading" title="rsHotbox: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/309b50c9-353f-5060-bbae-259a91413d1e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/309b50c9-353f-5060-bbae-259a91413d1e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsHotbox · Hotbox

> [rsMenu](./rsMenu) → **Assist** → Hotbox

[← Back to command index](/en/commands/)

**Function**: Bring up favourite commands at the pointer. Move from a main direction to a submenu without hunting through toolbars.

**Run**: Enter `rsHotbox` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsHotbox/image1.png'
</script>

## Viewport example

Earlier layout example. Directions and trigger behaviour follow the scheme enabled in [rsHotboxSettings](./rsHotboxSettings).

<ClientShot command :image-src="viewportImage" file="rsHotbox-en.png" alt="rsHotbox · Hotbox" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Focus the Rhino viewport and run the command. For keyboard activation enable the listener and check the trigger mode.
2. Point at a direction to expand a submenu. Click a command, or release over it in hold-to-run mode.
3. Press Esc or right-click to close.

**Output**: Runs the chosen command in the active viewport.

**Notes**: Open [rsHotboxSettings](./rsHotboxSettings) to change the trigger key, menu style or profile, and choose whether to cancel the current Rhino command before running a shortcut.
