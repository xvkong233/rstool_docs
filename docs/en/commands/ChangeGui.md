# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ChangeGui: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ChangeGui_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ChangeGui

> Module: Grasshopper Components / Util

[← Grasshopper component index](./grasshopper)

**Function**: Modify the display settings of the Grasshopper interface.

**Usage**:

1. Find the component under RSTool → Util in Grasshopper.
2. Connect color swatches to the background, grid, wire, and wire shadow inputs, then set switcher to True. Turn it off to exit this canvas style.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| switcher | switcher | Boolean |  |  | Toggle the display |
| canvas_back | canvas_back | Color | RGB(38, 38, 38) |  | Background color |
| canvas_grid | canvas_grid | Color | RGB(102, 102, 102) |  | Grid color |
| canvas_wire | canvas_wire | Color | RGB(255, 255, 255) |  | Wire color |
| canvas_shadow | canvas_shadow | Color | RGB(255, 170, 0) |  | Wire shadow color |

This component has no output ports.
