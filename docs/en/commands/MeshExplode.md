# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="MeshExplode: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ExplodeMesh_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> MeshExplode

> Module: Grasshopper Components / Mesh

[← Grasshopper component index](./grasshopper)

**Function**: Split the mesh into independent parts based on angular tolerances.

**Usage**:

1. Find the component under RSTool → Mesh in Grasshopper.
2. Connect the mesh and set AngleTolerance in radians. For example, 0.35 radians is about 20°. Preview each exploded mesh separately to inspect the separated face groups.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| mesh | mesh | Mesh |  |  | Mesh to explode |
| AngleTolerance | AngleTolerance | Number |  |  | Angular tolerance in radians |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| exploded | exploded | Mesh list | Mesh fragments after exploding |
