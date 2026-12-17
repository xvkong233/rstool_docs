# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="CurvesSplitAtIntersections: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/CurvsSplitAtIntersection_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> CurvesSplitAtIntersections

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Split multiple curves where they intersect.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Put curves that should split one another in the same branch. If two curves cross in plan, check that they also intersect in 3D.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Curves | C | Curve list |  |  | Split these curves at 3D intersections, self-intersections, and overlap boundaries. |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Regions | R | Curve list | Curve pieces in input order, including any curves that were left whole. |
