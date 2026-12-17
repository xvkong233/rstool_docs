# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="AddSpotLight: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/AddSpotLights_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> AddSpotLight

> Module: Grasshopper Components / Light

[← Grasshopper component index](./grasshopper)

**Function**: Batch add spotlights to Rhino documents based on input position and orientation.

**Usage**:

1. Find the component under RSTool → Light in Grasshopper.
2. Connect LocationPt, TargetPt, and a positive LightRadius. Each list can contain one value or one value per light.
3. Keep Run false to check Preview, then switch it from False to True to create a batch of lights in the active Rhino document.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Run | Run | Boolean | False |  | Switch from False to True to create lights once in the active document. |
| LocationPt | LocationPt | Point list |  |  | One location or one per light |
| TargetPt | TargetPt | Point list |  |  | One target or one per light |
| LightRadius | LightRadius | Number list |  |  | One positive radius or one per light |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Preview | P | Line list | Lines from each light to its target |
