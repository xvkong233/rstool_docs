# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="AddRectangularLights: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/AddRecLights_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> AddRectangularLights

> Module: Grasshopper Components / Light

[← Grasshopper component index](./grasshopper)

**Function**: Batch add rectangular lights to Rhino documents based on input geometry.

**Usage**:

1. Find the component under RSTool → Light in Grasshopper.
2. Connect rectangles with nonzero area to Rectangle.
3. Keep Run false to check Preview, then switch it from False to True to create a batch of lights in the active Rhino document.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Run | Run | Boolean | False |  | Switch from False to True to create lights once in the active document. |
| Rectangle | Rectangle | Rectangle list |  |  | Non-degenerate rectangles |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Preview | P | Rectangle list | Rectangular light boundaries |
