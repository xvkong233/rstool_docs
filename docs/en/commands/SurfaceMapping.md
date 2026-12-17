# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="SurfaceMapping: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/SurfaceMapping_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> SurfaceMapping

> Module: Grasshopper Components / TextureMapping

[← Grasshopper component index](./grasshopper)

**Function**: Applies a surface texture map to the object.

**Usage**:

1. Find the component under RSTool → TextureMapping in Grasshopper.
2. Connect a reference surface that follows the mesh so its closest-point UVs can map the vertices. Start with U Scale and V Scale at 1 to preview one texture span before adjusting either direction.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Mesh | Mesh | Mesh |  |  | Mesh to map |
| Surface | Surface | Surface |  |  | Surface for texture mapping |
| U Scale | U Scale | Number | 1 |  | Scale factor along U |
| V Scale | V Scale | Number | 1 |  | Scale factor along V |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| MappedMesh | MappedMesh | Mesh | Mesh with surface mapping |
