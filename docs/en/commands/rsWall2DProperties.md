# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWall2DProperties: right-click the rsWall button" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/5bdc5dd8-c655-5558-81ce-4212e1c6f673.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/5bdc5dd8-c655-5558-81ce-4212e1c6f673.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWall2DProperties · Edit 2D Wall Thickness

> Module: Architecture / Walls and Editing

[← Back to command index](/en/commands/)

> Right-click the [rsWall](./rsWall) toolbar button to run this command. The two commands share the visible button icon.

**Function**: Updates the selected walls and their junctions using the new thickness.

**Run**: Enter `rsWall2DProperties` in the Rhino command line (command-line interaction).

**Workflow**:

1. Select the 2D walls to update and press Enter.
2. Enter the new thickness in the Rhino command line using the current model units.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Thickness | Thickness | Length |  | Model units | Enter the new thickness for all selected 2D walls. |

**Notes**: Use this command when several walls should share a thickness. For a wall’s representation and other settings, select it and open Rhino Properties. Create walls with [rsWall](/en/commands/rsWall).
