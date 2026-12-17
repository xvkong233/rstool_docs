# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="MeshPipe: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/MeshPipe_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> MeshPipe

> Module: Grasshopper Components / Mesh

[← Grasshopper component index](./grasshopper)

**Function**: Generate meshed circular tubes along curves.

**Usage**:

1. Find the component under RSTool → Mesh in Grasshopper.
2. Connect a centerline and set radius. Use segments to set the number of sides per cross-section. If the pipe looks faceted along bends, reduce angleTol in radians.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Curve | Curve | Curve |  |  | Path curve for the mesh pipe |
| angleTol | angleTol | Number | 0.25 |  | Curve tessellation angle tolerance in radians, NOT degrees. Default 0.25 rad; larger values produce coarser polygonal rings. |
| radius | radius | Number | 1 |  | Pipe radius |
| segments | segments | Integer | 8 |  | Number of mesh segments |
| rotation | rotation | Number | 0 |  | Pipe cross-section rotation in radians. |
| cap | cap | Integer | 1 |  | End cap type · open · flat · round |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| meshPipe | meshPipe | Mesh | Generated mesh pipe |
