# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="BrepSmoothEdge: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/BrepSmoothEdge_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> BrepSmoothEdge

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Filter smoothly connected edges in Brep.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Connect a Brep and preview SmoothEdge and NotSmoothEdge in different colors to inspect smooth seams and the remaining edges. The test uses the Rhino document’s angular tolerance.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Brep | Brep | Brep |  |  | Surface edges to test for smoothness |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| SmoothEdge | SmoothEdge | Curve list | Smooth surface edges |
| NotSmoothEdge | NotSmoothEdge | Curve list | Non-smooth surface edges |
