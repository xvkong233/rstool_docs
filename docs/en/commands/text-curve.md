# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Text curve: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TextCurve_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Text curve

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Create text outline curves based on text content and font.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Set Text, Font, and Size, and use Plane for placement and orientation. Turn on CrvOn for a frame and set its margin with OffDistance.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Plane | Plane | Plane | World XY plane |  | Text plane |
| Text | Text | Text | RhinoStudio.cn |  | Text to create |
| Font | Font | Text | SimHei |  | Font family |
| Size | Size | Number | 1 |  | Text size |
| CrvOn | CrvOn | Boolean | False |  | Add a rectangular frame |
| OffDistance | OffDistance | Number | 0.1 |  | Frame offset distance |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| TextCurve | TextCurve | Curve list | Text outline curves |
