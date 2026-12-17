# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="PolyCrv to Arc: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/PolyCrvtoArc_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> PolyCrv to Arc

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Convert polycurves to arcs or straight line segments.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Connect the curve and start with the document tolerance. Adjust Tolerance and AngleTolerance, then overlay the approximation of arcs and lines on the original.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| PolyCrv | PolyCrv | Curve |  |  | Input polycurve |
| Tolerance | Tolerance | Number | Document tolerance |  | Fitting tolerance |
| AngleTolerance | AngleTolerance | Number | 1 |  | Angular tolerance |
| MinimumLength | MinimumLength | Number | 0 |  | Minimum segment length |
| MaximumLength | MaximumLength | Number | 0 |  | Maximum segment length |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| PolyCrv | PolyCrv | Curve | Curve fitted with arcs |
