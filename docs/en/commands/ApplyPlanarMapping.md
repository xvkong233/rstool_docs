# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ApplyPlanarMapping: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/PlanarMapping_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ApplyPlanarMapping

> Module: Grasshopper Components / TextureMapping

[← Grasshopper component index](./grasshopper)

**Function**: Applies a flat texture map to the object.

**Usage**:

1. Find the component under RSTool → TextureMapping in Grasshopper.
2. Use Rec to set the mapping plane and bounds. Rotate or resize the rectangle to adjust the texture orientation and coverage, then preview MappedMesh.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Mesh | Mesh | Mesh |  |  | Mesh to map |
| Rec | Rec | Rectangle |  |  | Rectangle defining the planar mapping |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| MappedMesh | MappedMesh | Mesh | Mesh with planar texture mapping |
