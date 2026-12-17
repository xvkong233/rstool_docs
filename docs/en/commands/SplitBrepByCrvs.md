# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="SplitBrepByCrvs: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/SpitBrepByCrvs_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> SplitBrepByCrvs

> Module: Grasshopper Components / Surface

[← Grasshopper component index](./grasshopper)

**Function**: Split the Brep using curves lying on the surface.

**Usage**:

1. Find the component under RSTool → Surface in Grasshopper.
2. Place the cutters on the target Brep before connecting SplitCrvs. Inspect each piece from SplitBreps. Extend a cutter across the boundary if needed.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Brep | Brep | Brep |  |  | Brep to split |
| SplitCrvs | SplitCrvs | Curve list |  |  | Splitting curves |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| SplitBreps | SplitBreps | Brep list | Split Breps |
