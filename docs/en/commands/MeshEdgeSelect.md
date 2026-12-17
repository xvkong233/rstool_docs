# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="MeshEdgeSelect: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/MeshEdgeSelect_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> MeshEdgeSelect

> Module: Grasshopper Components / Mesh

[← Grasshopper component index](./grasshopper)

**Function**: Filter mesh edges based on the angle between adjacent mesh faces.

**Usage**:

1. Find the component under RSTool → Mesh in Grasshopper.
2. Set AngleLimit in degrees. Raising it filters out more interior edges while keeping boundary edges. Start at 15° and inspect outLine.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Mesh | Mesh | Mesh |  |  | Mesh whose edges will be selected |
| AngleLimit | AngleLimit | Number | 15 |  | In degrees. Keep an edge between two faces when the angle between their normals exceeds this threshold. Edges without exactly two adjacent faces are kept. |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| outLine | outLine | Line list | Mesh edges |
