# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="OffsetBrep: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/OffsetBrep_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> OffsetBrep

> Module: Grasshopper Components / Surface

[← Grasshopper component index](./grasshopper)

**Function**: Offset Breps or polysurfaces and produce solid results.

**Usage**:

1. Find the component under RSTool → Surface in Grasshopper.
2. Check the distance direction with a single-sided offset. For a two-sided thickness of 20 model units, enable bothside and set distance to 10. Enable solid if you need a closed result.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| brep | brep | Brep |  |  | Input polysurface |
| distance | distance | Number | 1 |  | Signed distance in document units; half-thickness in bothside mode. |
| solid | solid | Boolean | True |  | Create solid geometry |
| extend | extend | Boolean | True |  | Extend the faces |
| bothside | bothside | Boolean | False |  | Offset on both sides |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| OffsetBrep | OffsetBrep | Brep list | Offset polysurface |
