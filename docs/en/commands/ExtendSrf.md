# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ExtendSrf: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ExtendSrf_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ExtendSrf

> Module: Grasshopper Components / Surface

[← Grasshopper component index](./grasshopper)

**Function**: Extends the surface in the specified direction.

**Usage**:

1. Find the component under RSTool → Surface in Grasshopper.
2. Identify the surface’s U or V direction and set ExtendDirection to 0 or 1. To extend only one end, leave the opposite Start or End length at 0.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Srf | Srf | Surface |  |  | Surface to extend |
| ExtendDirection | ExtendDirection | Integer | 0 |  | Extension direction · U · V |
| Start | Start | Number | 0 |  | Extension length at the start |
| End | End | Number | 0 |  | Extension length at the end |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| ExtendedSrf | ExtendedSrf | Surface | Extended surface |
