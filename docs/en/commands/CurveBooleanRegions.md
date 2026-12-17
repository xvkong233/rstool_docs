# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="CurveBooleanRegions: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/CurveBooleanRegion_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> CurveBooleanRegions

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Creates a Boolean region from a closed planar curve.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Connect the closed curves together to Curves. Reference Point locates the projection plane’s origin, and its orientation follows world XY. Enable Combine to merge overlapping regions.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Curves | C | Curve list |  |  | Closed planar curves to compute regions from |
| Reference Point | RefPt | Point |  |  | Origin of the projection plane |
| Combine | Combine | Boolean |  |  | Combine overlapping regions if true |
| Tolerance | Tol | Number | 0.001 |  | Tolerance for region calculation |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Regions | R | Curve list | Regions calculated from input curves |
