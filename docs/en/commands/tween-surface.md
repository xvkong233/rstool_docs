# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Tween Surface: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TweenSrf_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Tween Surface

> Module: Grasshopper Components / Surface

[← Grasshopper component index](./grasshopper)

**Function**: Reconstruct a NURBS transition surface between two surfaces by interpolating corresponding sample points.

**Usage**:

1. Find the component under RSTool → Surface in Grasshopper.
2. Connect two surfaces and set t for the transition position. Preview with low U Count and V Count, then refine the sampling and inspect Lines for correspondence.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Surface A | A | Surface |  |  | First surface; corresponds to t = 0. |
| Surface B | B | Surface |  |  | Second surface; corresponds to t = 1. Its UV orientation is matched to Surface A automatically. |
| U Count | U | Integer | 10 |  | Number of sampling divisions in the U direction. |
| V Count | V | Integer | 10 |  | Number of sampling divisions in the V direction. |
| t | T | Number | 0.5 |  | Tween position. 0 returns the Surface A side, 1 returns the Surface B side, and values outside this range extrapolate. |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Tween Surface | S | Brep | NURBS surface rebuilt through the interpolated grid points. |
| Lines | L | Line list | Lines joining corresponding sample points on Surface A and Surface B. |
| Points | P | Point list | Interpolated grid points at t, ordered with U varying fastest. |
