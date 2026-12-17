# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ZigzagRamp: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ZigzagRamp_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ZigzagRamp

> Module: Grasshopper Components / Architecture

[← Grasshopper component index](./grasshopper)

**Function**: Create a switchback ramp from multiple straight or polyline paths.

**Usage**:

1. Find the component under RSTool → Architecture in Grasshopper.
2. Connect an open polyline with at least two segments to Polyline. Set RampWidth and RailHeight in model units. Preview Ramp and Rail separately to check for overlaps at turns.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Polyline | Polyline | Curve |  |  | Ramp path polyline |
| RampWidth | RampWidth | Number | 2 |  | Ramp width |
| RailHeight | RailHeight | Number | 1.1 |  | Railing height |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Ramp | Ramp | Brep | Generated ramp |
| Rail | Rail | Brep list | Generated railing |
