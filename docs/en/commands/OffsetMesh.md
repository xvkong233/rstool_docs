# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="OffsetMesh: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/OffsetMesh_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> OffsetMesh

> Module: Grasshopper Components / Mesh

[← Grasshopper component index](./grasshopper)

**Function**: Offsets the mesh along the vertex normal direction.

**Usage**:

1. Find the component under RSTool → Mesh in Grasshopper.
2. Check the mesh normals before setting OffDis. A negative value offsets to the opposite side. Turn on BothSide for two sides or Solid to connect the offset boundaries into thickness.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Mesh | Mesh | Mesh |  |  | Mesh to offset |
| OffDis | OffDis | Number | 1 |  | Offset distance |
| BothSide | BothSide | Boolean | False |  | Offset on both sides |
| Solid | Solid | Boolean | False |  | Create solid geometry |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| offMesh | offMesh | Mesh list | Offset mesh |
