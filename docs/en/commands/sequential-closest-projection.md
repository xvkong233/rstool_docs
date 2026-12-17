# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Sequential Closest Projection: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/SequentialClosestProjection_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Sequential Closest Projection

> Module: Grasshopper Components / Points

[← Grasshopper component index](./grasshopper)

**Function**: The starting point is projected to the nearest point of the curve list in sequence, and the projection can be continued after moving along the tangential direction of the current curve at fixed intervals.

**Usage**:

1. Find the component under RSTool → Points in Grasshopper.
2. Order Curves for the projection chain. Start with Shift Distance=0 to see the closest-point results, then set Shift Interval and a signed offset and compare Projected Points with Shifted Points.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Start Point | P | Point |  |  | Starting point. Each projected point becomes the source point for the next curve. |
| Curves | C | Curve list |  |  | Ordered curves used for the chained closest-point projection. |
| Shift Interval | N | Integer | 1 |  | Shift once after every N projections. N must be at least 1. |
| Shift Distance | D | Number | 0.1 m converted to model units |  | Signed tangent shift distance. Positive follows the curve direction; negative reverses it. |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Projected Points | P | Point list | Closest point found on each input curve, in input order. |
| Parameters | t | Number list | Curve parameter of every projected point. |
| Shifted Points | S | Point list | Points produced by tangent shifts and passed to the next curve. |
