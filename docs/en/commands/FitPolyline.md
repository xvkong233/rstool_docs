# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="FitPolyline: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/FitPolyline_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> FitPolyline

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Fits an approximately smooth portion of a polyline to a curve.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Connect a polyline made of straight segments. Raising anglelimit allows segments at greater turns to join a fitted run. Lower it to retain more breaks.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| polyline | pl | Curve |  |  | Input polyline |
| anglelimit | a | Number |  |  | Angle threshold |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Curve | crv | Curve | Input polycurve |
