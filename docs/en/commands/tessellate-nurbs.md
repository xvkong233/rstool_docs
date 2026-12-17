# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Tessellate NURBS: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TessellateNurbs_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Tessellate NURBS

> Module: Grasshopper Components / Surface

[← Grasshopper component index](./grasshopper)

**Function**: Generate parametric pavement panels on NURBS single or polysurface surfaces.

**Usage**:

1. Find the component under RSTool → Surface in Grasshopper.
2. Start with Pattern=0 and small U Count and V Count values. Try Swap UV to change orientation, then use the corresponding Panels branches downstream.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Brep | B | Brep |  |  | NURBS surface or polysurface to tessellate. |
| Pattern | P | Integer | 0 | 0–11 | See the pattern list below. |
| U Count | U | Integer | 10 | > 0 | Number of divisions in the U direction. |
| V Count | V | Integer | 10 | > 0 | Number of divisions in the V direction. |
| Swap UV | Swap | Boolean | False |  | Swap the surface U and V directions. |
| Seed | S | Integer | 1 |  | Deterministic seed used by random patterns; ignored by other patterns. |

Pattern values are 0 Quad, 1 Diamond, 2 Triangle, 3 Random Quad, 4 Random Quad Panel, 5 Skewed Quad, 6 Hexagon, 7 Brick, 8 Herringbone, 9 Octagon Square, 10 Trihexagonal, and 11 Cairo Pentagonal.

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Panels | P | Brep tree | Tessellated Breps. Each output group is stored in a separate tree branch. |
| Group Names | N | Text list | Names corresponding to the panel tree branches. |
