# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="OffsetCrv: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/OfsetCrvs_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> OffsetCrv

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Offsets a curve on a specified plane.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Align plane with the input curve and adjust distance. To form a strip from an open curve, turn on bothside and choose linear or tangent caps.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| crvs | crvs | Curve |  |  | Curves to offset |
| plane | plane | Plane | World XY plane |  | Plane for the offset |
| distance | distance | Number | 1 |  | Offset distance |
| bothside | bothside | Boolean | False |  | Offset on both sides |
| cap | cap | Integer | 0 |  | End cap type · 0 = None · 1 = Linear · 2 = Tangency |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| offsetcrvs | offsetcrvs | Curve list | Offset curve |
