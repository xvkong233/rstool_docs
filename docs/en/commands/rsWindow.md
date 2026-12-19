# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWindow: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/8448251c-5c80-5064-b38a-9c6f7afbd64e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/8448251c-5c80-5064-b38a-9c6f7afbd64e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWindow · Window (2D / 3D)

> [rsMenu](./rsMenu) → **Architecture** → Window (2D / 3D)

[← Back to command index](/en/commands/)

::: info Version 2.0

Create 2D and 3D windows here. The old rsWindow2D name is no longer a separate entry.

[View the 2.0 command changes](/en/commands/v2)

:::

**Function**: Place fixed, casement or sliding windows along a wall. Draw an outline first for an arched or sloping window.

**Run**: Enter `rsWindow` in the Rhino command line (opens a settings window).

## Panel guide

Use **On wall** for a rectangular window. For an arch, switch to **3D → By profile** and select the outline, divisions and wall.

<ClientShot command file="rsWindow-en.png" alt="rsWindow · Window (2D / 3D)" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. For On wall, choose a type and width. Set the height and sill for 3D windows.
2. Choose Pier for a fixed gap to a corner. To set the opening center along the wall axis, choose Start or End and then Center.
3. Check the viewport preview and click to place. Continue placing and press Esc to finish. Placed objects stay in the model.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Placement mode | OutputMode | enum | Automatic | Automatic / 2D / 3D | Detect the wall near the pointer, or choose a fixed dimension. |
| Method | Method | Option | On wall | On wall / By profile | Use On wall for repeated placements and By profile for a custom elevation outline. |
| Window type | Window type | Option | Fixed | Fixed / Casement / Sliding | Check the moving sash and direction for casement and sliding windows. |
| Window width | Width | double | 1200 mm | Must fit wall ends and opening clearance | The 2D symbol follows the clear width. |
| 3D height / sill height | HeightSill | group | 1500 mm / 900 mm | Must fit the host wall height | Size presets set both width and height. |
| Along-wall positioning | PositionMode | enum | Pointer | Pointer / From start / From end / Pier width | Start/end distances follow the wall axis with center, near-edge, or far-edge anchors. Pier width measures to the near opening edge. |
| Distance / pier width | PositionDistance | group | 1000 mm / 100 mm | Validated against wall length and opening clearance | Measure pier width from the nearest exposed wall end or clear corner on the pointer side; curved walls use side arc length. |

**Output**: Independent parametric windows and hosted wall openings.

**Notes**: Select an existing opening in Rhino Properties to change its position. Preview centering or equal spacing before applying changes. Moving or deleting the object updates the wall.

## Make an arched window

1. Draw a closed elevation outline. Connected lines and arcs also work. For a curved wall, keep the outline plane parallel to the chord between its ends.
2. Choose **3D → By profile**, select the outline curves, then pick the 3D wall or closed solid.
3. Enter `1 2 1` for three columns with a wider middle pane. For custom divisions, pick coplanar mullion centerlines under Dividers. Clear them to return to the regular grid.
4. Review the preview and click **Create windows**. Use [rsEditProfile](./rsEditProfile) to reshape an existing window.
