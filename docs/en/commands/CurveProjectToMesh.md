# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="CurveProjectToMesh: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/CrvProjectToMesh_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> CurveProjectToMesh

> Module: Grasshopper Components / Mesh

[← Grasshopper component index](./grasshopper)

**Function**: Projects a curve to the mesh in the specified direction.

**Usage**:

1. Find the component under RSTool → Mesh in Grasshopper.
2. Connect the mesh and curves, then set Vector to the projection direction, such as −Z for a downward projection. If the output is empty, check whether the curves reach the mesh along that direction.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| mesh | mesh | Mesh |  |  | Target mesh for projection |
| Curve | Curve | Curve list |  |  | Curve to project |
| Vector | Vector | Vector |  |  | Direction of projection |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| ProjectedCrvs | ProjectedCrvs | Curve list | Projected curves |
