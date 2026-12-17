# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ExtendCrvOnSrf: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ExtendCrvOnSrf_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ExtendCrvOnSrf

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Extends the ends of the curve along the surface to the surface boundary.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Connect a curve that lies on Srf to Crv. Set Side to 0 for the start, 1 for the end, or 2 for both ends.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Crv | Crv | Curve |  |  | Curve to extend |
| Srf | Srf | Surface |  |  | Reference surface |
| Side | Side | Integer | 2 |  | End to extend |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| ExtendedCrv | ExtendedCrv | Curve | Extended curve |
