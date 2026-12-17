# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Loop Offset Curve On Surface: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/LoopOffsetCrvOnSrf_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Loop Offset Curve On Surface

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Continuously offset the curve on the surface, and continue with the next round of offset after each fitting and extension to the boundary.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Start with a curve on the target surface. Set Distance for the spacing and test with a small Count. Adjust Fit Tolerance to simplify control points. The result may contain fewer curves if the offset reaches the edge.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Curve | C | Curve |  |  | Curve to offset. The curve must lie on the target surface. |
| Surface | S | Brep |  |  | Target single-face surface. If a polysurface is supplied, only its first face is used. |
| Distance | D | Number | 1 m converted to model units |  | Distance between consecutive curves. The sign selects the side; if the first offset fails, the opposite side is tried automatically. |
| Count | N | Integer | 10 |  | Maximum number of offset curves to create. |
| Fit Tolerance | T | Number | 0.001 m converted to model units |  | Tolerance used to fit each offset curve and limit control-point growth. Use zero or a negative value to disable fitting. |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Curves | C | Curve list | Consecutive offset curves, extended to the surface boundary when possible. |
