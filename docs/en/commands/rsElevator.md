# <span class="rstool-command-icon rstool-command-icon--heading" title="rsElevator: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/4dec889c-c7c5-57e6-bb0c-bff0dc6044c3.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/4dec889c-c7c5-57e6-bb0c-bff0dc6044c3.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsElevator · Elevator (2D / 3D)

> [rsMenu](./rsMenu) → **Architecture** → Elevator (2D / 3D)

[← Back to command index](/en/commands/)

::: info Version 2.0

Create 2D and 3D elevators here. rsElevator2D is no longer a standalone command.

[View the 2.0 command changes](/en/commands/v2)

:::

**Function**: Place an elevator against a wall. In 2D it appears as a plan symbol. In 3D it has a cabin, frame and double doors. The wall opening follows the elevator.

**Run**: Enter `rsElevator` in the Rhino command line (opens a settings window).

## Panel guide

Size the door first, then check the cabin footprint. Near a corner, the door may fit even when the cabin does not.

<ClientShot command file="rsElevator-en.png" alt="rsElevator · Elevator (2D / 3D)" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Use Auto or select 2D or 3D. Set door width and choose a cabin preset. Check both opening height and cabin height in 3D.
2. Choose Pier for a fixed gap to a corner. To set the opening center along the wall axis, choose Start or End and then Center.
3. Hover on the desired cabin side of the wall. Use Flip cabin side if it faces the wrong way.
4. Check the viewport preview and click to place. Continue placing and press Esc to finish. Placed objects stay in the model.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Placement mode | OutputMode | enum | Automatic | Automatic / 2D / 3D | Detect the wall near the pointer, or choose a fixed dimension. |
| Along-wall positioning | PositionMode | enum | Pointer | Pointer / From start / From end / Pier width | Start/end distances follow the wall axis with center, near-edge, or far-edge anchors. Pier width measures to the near opening edge. |
| Distance / pier width | PositionDistance | group | 1000 mm / 100 mm | Validated against wall length and opening clearance | Measure pier width from the nearest exposed wall end or clear corner on the pointer side; curved walls use side arc length. |
| Cabin width / depth / height | Cabin | group | 1600 / 1600 / 2500 mm | Must satisfy cabin occupancy and clearance | Width and depth are shared; height applies to 3D. |
| Clear door width / height | DoorOpening | group | 900 / 2100 mm | Must fit the cabin and host wall | The wall cut follows clear door dimensions. |
| Cabin side | CabinSide | bool | Pointer wall side | Can be flipped | Interactive base elevation follows the current construction plane of the pointer viewport. |

**Output**: Independent parametric 2D/3D elevators and hosted openings.

**Notes**: Pier width stops at the door edge. If the cabin will not fit near a wall end, move it inward and check its width. Moving a 3D elevator updates the openings in both walls.
