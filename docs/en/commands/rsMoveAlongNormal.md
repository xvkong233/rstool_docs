# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMoveAlongNormal: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7764be2b-9223-523a-a496-7814e0139810.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7764be2b-9223-523a-a496-7814e0139810.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMoveAlongNormal · Move SubD Along Normal

> [rsMenu](./rsMenu) → **SubD Assist** → Move SubD Along Normal

[← Back to command index](/en/commands/)

**Function**: Push or pull a patch of control points along their individual normals to raise a ridge or form a groove in a curved shell.

**Run**: Enter `rsMoveAlongNormal` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsMoveAlongNormal/example.svg'
</script>

## Worked example

In this section diagram, green arrows indicate local normals and orange dots mark selected controls.

<ClientShot command :image-src="viewportImage" file="rsMoveAlongNormal-en.png" alt="rsMoveAlongNormal · Move SubD Along Normal" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Turn on the control points of a SubD or mesh and select a group.
2. Drag to preview and click to confirm, or type a distance and press Enter.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Distance | Distance | Number | Drag or type | Model units | Positive follows the normal and negative reverses it. |

**Output**: Updates the original control points in place.

**Notes**: Direction follows the model normals. Start with a short distance and check the sign before increasing it.
