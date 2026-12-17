# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMayaTransferSettings: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/34f12816-446c-5d54-af70-b9efdb19b2b2.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/34f12816-446c-5d54-af70-b9efdb19b2b2.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMayaTransferSettings · Rhino-Maya transfer settings

> Module: Utilities / Import & Export

[← Back to command index](/en/commands/)

**Function**: Set the axis, unit conversion and SubD handling for models received from Maya.

**Run**: Enter `rsMayaTransferSettings` in the Rhino command line (opens a settings window).

**Workflow**:

1. Choose an import mode and check axes and units.
2. Click Apply to save and continue, or Save and close. Resend from Maya after switching to subdivided meshes.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Up axis and units | Up axis and units | option |  |  | Convert the source up axis and scale to the current Rhino document units. |
| SubD import | SubD import | option |  |  | Keep SubD for control-point edits, choose a subdivided mesh for Maya smoothing, or import only the control mesh. |
| Subdivision level | Subdivision level | option |  | 1–4 | Higher levels create more faces. |
| Creases | Creases | option |  | 0.01–100 | Ignore soft creases, use native weights or map them all to creases. The threshold identifies hard creases. |

**Notes**: Cancel discards only the edits made since the last Apply.
