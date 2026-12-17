# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ArcBlend: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ArcBlend_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ArcBlend

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Use arcs to create transitional connections between curves.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. The component blends the end points of both curves. To use a start point, reverse that curve before adjusting ratio to inspect the arc blend.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| CurveA | CurveA | Curve |  |  | First curve |
| CurveB | CurveB | Curve |  |  | Second curve |
| ratio | ratio | Number |  |  | Blend ratio |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| ArcCrv | ArcCrv | Curve | Blending arc |
