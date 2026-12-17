# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="MinBoundingRec: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/MinBoundingRec_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> MinBoundingRec

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Computes the minimum enclosing rectangle of a geometric object.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Connect a planar outline to crv and inspect the rotated bounding rectangle from minRec. For a tilted outline, first align it to world XY to compare the result.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| crv | crv | Curve |  |  | Curve to enclose |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| minRec | minRec | Curve | Minimum bounding rectangle |
