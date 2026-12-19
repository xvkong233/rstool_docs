# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSendToMax: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/162239f8-71de-5f75-be57-c7614b24bd68.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/162239f8-71de-5f75-be57-c7614b24bd68.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSendToMax · Send Model to 3ds Max

> [rsMenu](./rsMenu) → **Assist** → Send Model to 3ds Max

[← Back to command index](/en/commands/)

**Function**: Append selected geometry to an open 3ds Max scene. Check scale and placement with one object first.

**Run**: Enter `rsSendToMax` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsSendToMax/example.svg'
</script>

## Worked example

The diagram shows transfer direction. Check the recipient before repeating the transfer.

<ClientShot command :image-src="viewportImage" file="rsSendToMax-en.png" alt="rsSendToMax · Send Model to 3ds Max" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Open the destination in 3ds Max. The first run checks the companion scripts. If updated, save your work, reopen Max and send again.
2. Select meshes, surfaces, polysurfaces, extrusions or SubD in Rhino. Keep a single receiver available and wait for its confirmation.
3. For the reverse direction, choose RSTool → Send selection to Rhino in Max. Keep the destination Rhino document open until receipt.

**Output**: Transfer selected geometry to 3ds Max as meshes, or send a selection back from Max to Rhino.

**Notes**: The verified companion targets 3ds Max 2024. Each transfer adds a new batch. Basic colors and readable diffuse maps can transfer. Complex materials, modifier stacks and the original NURBS control structure do not round-trip intact. Split batches larger than one million vertices or two million triangles.
