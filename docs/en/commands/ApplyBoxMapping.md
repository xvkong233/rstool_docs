# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ApplyBoxMapping: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/BoxMapping_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ApplyBoxMapping

> Module: Grasshopper Components / TextureMapping

[← Grasshopper component index](./grasshopper)

**Function**: Applies a box texture map to the object.

**Usage**:

1. Find the component under RSTool → TextureMapping in Grasshopper.
2. Use Box to define the mapping directions and bounds. Align it to the model and use MappedMesh, with its new UVs, for preview or export.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Mesh | Mesh | Mesh |  |  | Mesh to map |
| Box | Box | Box |  |  | Box defining the texture mapping |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| MappedMesh | MappedMesh | Mesh | Mesh with box mapping |
