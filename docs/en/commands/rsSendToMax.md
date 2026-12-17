# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSendToMax: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/162239f8-71de-5f75-be57-c7614b24bd68.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/162239f8-71de-5f75-be57-c7614b24bd68.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSendToMax · Send to 3ds Max

> Module: Utilities / Import & Export

[← Back to command index](/en/commands/)

**Function**: Transfer selected geometry to 3ds Max as meshes, or send a selection back from Max to Rhino.

**Run**: Enter `rsSendToMax` in the Rhino command line (command-line interaction).

**Workflow**:

1. Open the destination in 3ds Max. The first run checks the companion scripts. If updated, save your work, reopen Max and send again.
2. Select meshes, surfaces, polysurfaces, extrusions or SubD in Rhino. Keep a single receiver available and wait for its confirmation.
3. For the reverse direction, choose RSTool → Send selection to Rhino in Max. Keep the destination Rhino document open until receipt.

**Notes**: The verified companion targets 3ds Max 2024. Each transfer adds a new batch. Basic colors and readable diffuse maps can transfer. Complex materials, modifier stacks and the original NURBS control structure do not round-trip intact. Split batches larger than one million vertices or two million triangles.
