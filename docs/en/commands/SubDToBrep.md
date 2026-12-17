# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="SubDToBrep: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/SubDToBrep_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> SubDToBrep

> Module: Grasshopper Components / SubD

[← Grasshopper component index](./grasshopper)

**Function**: Convert SubD object to NURBS Brep.

**Usage**:

1. Find the component under RSTool → SubD in Grasshopper.
2. Connect a SubD and pass the converted Brep to operations that need NURBS geometry, such as splitting surfaces or extracting edges.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| SubD | SubD | SubD |  |  | Input SubD surface |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Brep | Brep | Brep | Converted Brep geometry |
