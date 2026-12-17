# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="CreaseVertex: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/CreaseVertex_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> CreaseVertex

> Module: Grasshopper Components / SubD

[← Grasshopper component index](./grasshopper)

**Function**: Sets the specified SubD vertex to an acute vertex.

**Usage**:

1. Find the component under RSTool → SubD in Grasshopper.
2. Take the vertices to sharpen from the SubD control net and connect them to CreasePt. The positions must match the control vertices exactly.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| SubD | SubD | SubD |  |  | SubD object to modify |
| CreasePt | CreasePt | Point list |  |  | Points identifying creases |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| SubD | SubD | SubD | Modified SubD surface |
