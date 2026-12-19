# <span class="rstool-command-icon rstool-command-icon--heading" title="rsKeyCast: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/bd9d6b06-0a7b-5b13-a455-d58a767ddae6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/bd9d6b06-0a7b-5b13-a455-d58a767ddae6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsKeyCast · Keystroke Overlay

> [rsMenu](./rsMenu) → **Assist** → Keystroke Overlay

[← Back to command index](/en/commands/)

**Function**: Display keyboard shortcuts during tutorials. Pause before typing private information.

**Run**: Enter `rsKeyCast` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsKeyCast/example.svg'
</script>

## Worked example

The diagram shows a shortcut and the pause chord. Adjust the overlay in [rsKeyCastSettings](./rsKeyCastSettings).

<ClientShot command :image-src="viewportImage" file="rsKeyCast-en.png" alt="rsKeyCast · Keystroke Overlay" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run to enable the overlay and test a shortcut.
2. Press Ctrl + Alt + P to pause or resume. Run again to stop.

## Example output

![rsKeyCast · Button display floating layer effect](../../assets/rsKeyCast/image1.png)
*Key display: The currently pressed Ctrl, Alt, P, D, W and other key combinations are displayed in real time on the screen floating layer*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Output**: Start or stop the screen button display overlay

**Notes**: Switching commands: run again to stop; Ctrl+Alt+P pause/resume; appearance controlled by rsKeyCastSettings
