# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Helix: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/HelixCrv_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Helix

> Module: Grasshopper Components / Curve

[← Grasshopper component index](./grasshopper)

**Function**: Create a spiral or spring-like curve.

**Usage**:

1. Find the component under RSTool → Curve in Grasshopper.
2. Set the origin and axis using plane, then set pitch and turnCount. Equal end radii give a constant-radius helix. Adjust radiusEnd to make it taper or widen.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| plane | plane | Plane |  |  | Construction plane |
| pitch | pitch | Number |  |  | Helix pitch |
| turnCount | turnCount | Number |  |  | Number of turns |
| radiusStart | radiusStart | Number |  |  | Start radius |
| radiusEnd | radiusEnd | Number |  |  | End radius |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| HelixCrv | HelixCrv | Curve | Helix curve |
