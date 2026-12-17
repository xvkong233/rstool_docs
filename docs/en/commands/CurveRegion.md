# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="CurveRegion: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/CurveRegion_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> CurveRegion

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Analyze planar curves and generate closed regions.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Put the intersecting curves that form the planar outline in the same branch of Curves. Preview Regions to check which loops are closed.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Curves | C | Curve list |  |  | Curves used to create regions |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Regions | R | Curve list | Regions calculated from input curves |
