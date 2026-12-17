# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="DivideCrvByDistanceList: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/DivideCrvByDistanceList_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> DivideCrvByDistanceList

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Get the points on the curve in sequence according to the given distance list.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Check the start and direction of Curve, then connect DistanceList in order. Each value is a straight-line spacing, so 2 and 3 look for successive points 2 and 3 units away.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Curve | Curve | Curve |  |  | Input curve |
| DistanceList | DistanceList | Number list |  |  | List of distances |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Points | Points | Point list | Resulting points |
