# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWalker: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/2bb1c859-1f2c-5518-9ef9-b216ae5a5656.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/2bb1c859-1f2c-5518-9ef9-b216ae5a5656.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWalker · Walk Simulation

> [rsMenu](./rsMenu) → **Fun** → Walk Simulation

[← Back to command index](/en/commands/)

**Function**: Walk a street or check a room layout using the keyboard. Only the camera moves.

**Run**: Enter `rsWalker` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsWalker/image1.png'
</script>

## Viewport example

The viewport overlay controls navigation. Start slowly and adjust to the scene.

<ClientShot command :image-src="viewportImage" file="rsWalker-en.png" alt="rsWalker · Walk Simulation" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Command line input rsWalker
2. First Time: Set Speed/Framerate/Motion Trigger/Input Lock and Launch
3. After that: you can stop/adjust parameters/view status
4. Hold trigger key + WASD/QE in viewport to move camera around

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| speed | Speed | double | 3.0 | 0.1~1000 | Moving speed m/s |
| Frame rate | FPS | integer | 120 | 15~240 | Target refresh frame rate |
| Mobile trigger | MoveTrigger | toggle | Shift | Shift/RightMouse | Hold this key to move with WASD/QE |
| input lock | InputLock | toggle | false | off/on | Lock input to capture command related keystrokes |

**Output**: Enter FPS-style walkthrough mode and use WASD/QE to move the camera in the viewport (without modifying the geometry)

**Notes**: Press Esc in the active viewport to leave. Switching the active viewport stops the session and releases keyboard control.
