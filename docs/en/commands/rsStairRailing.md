# <span class="rstool-command-icon rstool-command-icon--heading" title="rsStairRailing: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/83bc5c14-49cd-50a3-9016-10832cd75405.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/83bc5c14-49cd-50a3-9016-10832cd75405.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsStairRailing · Add Stair Railings

> Module: Architecture / Stairs & Ramps

[← Back to command index](/en/commands/)

**Function**: Add independently editable railings that follow changes to a parametric 3D stair.

**Run**: Enter `rsStairRailing` in the Rhino command line (opens a settings window).

**Workflow**:

1. Select a parametric 3D stair.
2. Choose the left side, right side or both, then set railing style, dimensions and components.
3. Choose Generate. Select each resulting railing to continue editing it in Properties.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Side | Side | option |  | Left, right, both | Leave just one side checked to generate a single railing. |
| Style and dimensions | Style and dimensions | option |  |  | Choose a railing style, then adjust the height and members to suit the stair. |

**Output**: Creates separate associated railings and turns off the built-in rails on both sides of the stair.

**Notes**: Choose a single side when required. Standard stair Breps have no stair association data. Use [rsRailing](/en/commands/rsRailing) for a railing along a custom path.
