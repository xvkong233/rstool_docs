# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="FilletMultipleRadii: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/FilletsMutipleRadius_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> FilletMultipleRadii

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Use multiple radii to sequentially fillet the corners of a curve.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Order RadiusList by the curve direction. Use 0 to skip a corner. For example, 1, 0, 2 leaves the second corner unchanged.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Curve | C | Curve |  |  | Curve to fillet |
| RadiusList | RL | Number list |  |  | Fillet radius list |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| FilletCrv | FC | Curve | Filleted curve |
