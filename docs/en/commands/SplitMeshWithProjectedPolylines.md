# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="SplitMeshWithProjectedPolylines: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/SplitMeshWithProjectedPolylines_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> SplitMeshWithProjectedPolylines

> Module: Grasshopper Components / Mesh

[← Grasshopper component index](./grasshopper)

**Function**: Split the mesh using polylines projected onto the mesh.

**Usage**:

1. Find the component under RSTool → Mesh in Grasshopper.
2. Convert the cutters to polylines and connect them to Polylines with the target mesh. Preview the pieces from SplitMesh to verify the cutters cross the intended area.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| mesh | mesh | Mesh |  |  | Mesh to split |
| Polylines | Polylines | Curve list |  |  | Cutting polyline |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| SplitMesh | SplitMesh | Mesh list | Split mesh pieces |
