# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDoor: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f3c2c7de-4af3-5caf-966a-20ea0656ec1d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f3c2c7de-4af3-5caf-966a-20ea0656ec1d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDoor · Door (2D / 3D)

> [rsMenu](./rsMenu) → **Architecture** → Door (2D / 3D)

[← Back to command index](/en/commands/)

::: info Version 2.0

Create 2D and 3D doors here. The old rsDoor2D name is no longer a separate entry.

[View the 2.0 command changes](/en/commands/v2)

:::

**Function**: Place doors along 2D or 3D walls or fit glass doors to a 3D curtain wall grid. The opening follows edits to the door.

**Run**: Enter `rsDoor` in the Rhino command line (opens a settings window).

## Panel guide

The example shows 3D placement. For a single door beside a corner, choose a 900 mm clear width and a 200 mm pier. Move the pointer to check which side retains the pier.

<ClientShot command file="rsDoor-en.png" alt="rsDoor · Door (2D / 3D)" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Leave Auto on and hover over the target wall without preselecting it. Choose 2D or 3D explicitly if both overlap.
2. Choose a type and clear width. Scroll down for 3D height and sill. Check the wall side, hinge side or sliding direction for that type.
3. Choose Pier for a fixed gap to a corner. To set the opening center along the wall axis, choose Start or End and then Center.
4. Check the viewport preview and click to place. Continue placing and press Esc to finish. Placed objects stay in the model.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Placement mode | OutputMode | enum | Automatic | Automatic / 2D / 3D | Detect the wall near the pointer, or choose a fixed dimension. |
| Door type | Door type | Option | Single | Single / Double / Open passage / Sliding / Revolving | An open passage has no leaf. Revolving uses a pivot door on a regular wall and a four-wing glass door on a 3D curtain wall. |
| Door width | Width | double | 900 mm | Must fit wall ends and neighboring openings | Use common clear-width preset buttons. |
| Along-wall positioning | PositionMode | enum | Pointer | Pointer / From start / From end / Pier width | Start/end distances follow the wall axis with center, near-edge, or far-edge anchors. Pier width measures to the near opening edge. |
| Distance / pier width | PositionDistance | group | 1000 mm / 100 mm | Validated against wall length and opening clearance | Measure pier width from the nearest exposed wall end or clear corner on the pointer side; curved walls use side arc length. |
| Door leaf | Door leaf | Option | By host | By host / Solid / Framed glass | By host uses glass on curtain walls. This 3D control is hidden for passages and revolving doors. |
| Curtain layout | Curtain layout | Option | By curtain bay | By curtain bay / Custom width | Choose Custom width for an entrance that spans several bays. |
| Swing or rotation | Swing or rotation | Option |  | Depends on type | Set the plan swing of a hinged door or the rotation of a revolving door. |
| Height and sill | Height and sill | Length | 2100 mm / 0 | Within the wall height | Check that the door head fits below the wall top. |

**Output**: Independent parametric doors and hosted wall openings.

**Notes**: Select an existing opening in Rhino Properties to change its position. Preview centering or equal spacing before applying changes. Moving or deleting the object updates the wall.
