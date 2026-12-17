# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="2dTextToScreen: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/2dTxtToScreen_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> 2dTextToScreen

> Module: Grasshopper Components / Display

[← Grasshopper component index](./grasshopper)

**Function**: Displays 2D text in screen coordinates of the Rhino viewport, suitable for auxiliary annotation and previewing.

**Usage**:

1. Find the component under RSTool → Display in Grasshopper.
2. Set Location in screen pixels and adjust Size and Color in the Rhino viewport. Connect a frame counter to Text for a recording overlay.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Text | T | Text |  |  | Text shown in the viewport |
| Location | L | Point |  |  | Text position in screen pixels |
| Size | S | Number | 12 |  | Text height |
| Color | C | Color | Black |  | Text color |
| Font | F | Text | Optional |  | Font family |

This component has no output ports.
