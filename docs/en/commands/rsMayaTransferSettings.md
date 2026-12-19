# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMayaTransferSettings: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/34f12816-446c-5d54-af70-b9efdb19b2b2.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/34f12816-446c-5d54-af70-b9efdb19b2b2.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMayaTransferSettings · Rhino-Maya Transfer Settings

> [rsMenu](./rsMenu) → **SubD Assist** → Rhino-Maya Transfer Settings

[← Back to command index](/en/commands/)

**Function**: Choose how Rhino receives orientation, dimensions and creases from Maya. Keep SubD for control point edits or use a subdivided mesh for Maya’s smoothed shape.

**Run**: Enter `rsMayaTransferSettings` in the Rhino command line (opens a settings window).

## Panel guide

Check coordinates and units above the geometry options. Read the guidance below before saving.

<ClientShot command file="rsMayaTransferSettings-en.png" alt="rsMayaTransferSettings · Rhino-Maya Transfer Settings" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Check Maya’s up axis and actual units. Normally keep both conversion options enabled.
2. Keep Rhino SubD, request a subdivided mesh or import just the control mesh. Set the subdivision level for a subdivided mesh.
3. Apply to save and continue, or save and close. Resend from Maya when switching to subdivided mesh.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Subdivision level | Subdivision level | Number | 2 | 1–4 | Higher levels increase face count. |
| Soft creases | Soft creases | Option | Native weighted creases | Ignore, weighted, all creased | Controls lighter creases on retained SubD. |
| Hard threshold | Hard threshold | Number | 9.5 | 0.01–100 | Sharpness at or above this value produces a hard crease. |

**Output**: Saves preferences for future transfers. Existing geometry stays unchanged.

**Notes**: Maya evaluates subdivision before sending a regular mesh. Cancel discards changes since the last Apply.
