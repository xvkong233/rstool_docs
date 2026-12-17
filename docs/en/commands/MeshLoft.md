# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="MeshLoft: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/MeshLoft_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> MeshLoft

> Module: Grasshopper Components / Mesh

[← Grasshopper component index](./grasshopper)

**Function**: Generate a mesh from a set of polyline lofts.

**Usage**:

1. Find the component under RSTool → Mesh in Grasshopper.
2. Connect at least two ordered polyline sections in one branch. Keep the vertex count and open or closed state consistent, and align the seams of closed sections. Enable Close to join the last section to the first.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Polylines | Polylines | Curve list |  |  | Polyline sections to loft |
| Close | Close | Boolean | False |  | Connect the last section back to the first |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Mesh | Mesh | Mesh | Lofted mesh |
