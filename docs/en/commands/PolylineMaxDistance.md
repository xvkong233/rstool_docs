# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="PolylineMaxDistance: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/PolylineMaxDistance_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> PolylineMaxDistance

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Finds the two furthest vertices in a polyline and creates a connection.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Connect a polyline and read Line for the segment between its farthest vertices. For a rectangular outline, measure this diagonal to get the maximum span.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Polyline | Polyline | Curve |  |  | Find the line between the two most distant polygon vertices |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Line | Line | Curve | Line joining the most distant points |
