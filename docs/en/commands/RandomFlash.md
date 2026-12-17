# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="RandomFlash: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/RandomFlash_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> RandomFlash

> Module: Grasshopper Components / Animation

[← Grasshopper component index](./grasshopper)

**Function**: Generates a random flash animation effect for an object.

**Usage**:

1. Find the component under RSTool → Animation in Grasshopper.
2. Connect a list to Geometry and a 0–1 slider to timeline. Higher values make each object more likely to appear in GeometryOut. The random sample changes with each solve.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Geometry | Geometry | Geometry list |  |  | Objects to animate |
| timeline | timeline | Number | 0 |  | Normalized animation time from 0 to 1 |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| GeometryOut | GeometryOut | Geometry list | Animated objects |
