# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Unroller: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/Unroll_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Unroller

> Module: Grasshopper Components / Surface

[← Grasshopper component index](./grasshopper)

**Function**: Unfold single or polysurfaces and output the corresponding unfolded geometry.

**Usage**:

1. Find the component under RSTool → Surface in Grasshopper.
2. Connect a developable surface or polysurface to brep. To carry one seam or marking curve into the flat layout, connect it to crv and read UnrolledCrv.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| brep | brep | Brep |  |  | Surface or polysurface to unroll |
| crv | crv | Curve | Optional |  | Curves that follow the surface when unrolled |
| explode | explode | Boolean | True |  | Separate the faces while unrolling |
| ExplodeSpacing | ExplodeSpacing | Number | 1 |  | Spacing between separated faces |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| UnrolledBrep | UnrolledBrep | Brep list | Unrolled surfaces |
| UnrolledCrv | UnrolledCrv | Curve list | Unrolled curves |
