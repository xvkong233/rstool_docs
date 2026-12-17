# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="OffsetCrvOnSrfThroughPt: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/OffsetCrvOnSrfThoughtPt_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> OffsetCrvOnSrfThroughPt

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Offsets a curve on a surface and passes the result through specified points.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Set the start curve on Srf with Crv, then use Pt to mark where the offset should pass. For an off-surface Pt, the component uses the closest point on the surface.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Crv | Crv | Curve |  |  | Curve to offset |
| Pt | Pt | Point |  |  | Point the offset curve must pass through |
| Srf | Srf | Surface |  |  | Reference surface |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| OffsetCrv | OffsetCrv | Curve | Offset curve |
