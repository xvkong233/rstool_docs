# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Tween SubD: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TweenSubD_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Tween SubD

> Module: Grasshopper Components / SubD

[← Grasshopper component index](./grasshopper)

**Function**: Create evenly spaced shapes between two SubDs with matching topology, preserving connectivity and crease tags.

**Usage**:

1. Find the component under RSTool → SubD in Grasshopper.
2. Duplicate the starting SubD and move the copy’s control points to create the end shape. This preserves vertex order and connectivity.
3. Connect the shapes to SubD A and SubD B and set Count. A count of 2 gives two intermediate shapes, at one-third and two-thirds of the way from A to B.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| SubD A | A | SubD |  |  | Start SubD; supplies the output topology and crease tags. |
| SubD B | B | SubD |  |  | End SubD; control-point order, edge and face connectivity, and tags must match A. |
| Count | N | Integer | 1 | ≥ 1 | Number of evenly spaced intermediate SubDs, excluding both endpoints. |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Tween SubDs | S | SubD list | Intermediate SubDs ordered from A toward B. |
