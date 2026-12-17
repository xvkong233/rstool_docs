# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="GetCamera: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/GetCamera_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> GetCamera

> Module: Grasshopper Components / Animation

[← Grasshopper component index](./grasshopper)

**Function**: Read camera information for the current Rhino viewport.

**Usage**:

1. Find the component under RSTool → Animation in Grasshopper.
2. Activate the Rhino viewport you want to read and set Active to True. Connect CameraLocation and CameraTarget to SetCamera to reuse that camera position and target.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Active | Active | Boolean | False |  | Read the current camera settings |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| CameraLocation | CameraLocation | Point | Camera position |
| CameraTarget | CameraTarget | Point | Camera target |
| CameraPlane | CameraPlane | Plane | Camera plane |
