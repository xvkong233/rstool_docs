# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ShrinkTrimmedSrf: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TrimmedSrf_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ShrinkTrimmedSrf

> Module: Grasshopper Components / Surface

[← Grasshopper component index](./grasshopper)

**Function**: Shrinks the underlying surface of the trimmed surface to the trimming boundary.

**Usage**:

1. Find the component under RSTool → Surface in Grasshopper.
2. Connect a trimmed face to brep after a Boolean or trim operation. Use Shrunk for downstream sampling or texture mapping based on the reduced underlying surface.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| brep | brep | Brep list |  |  | Trimmed surface |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Shrunk | Shrunk | Brep list | Shrunk surface |
