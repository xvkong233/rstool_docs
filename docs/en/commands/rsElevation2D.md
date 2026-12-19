# <span class="rstool-command-icon rstool-command-icon--heading" title="rsElevation2D: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3f7505de-4da8-57e4-9f85-26b863fac3dc.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3f7505de-4da8-57e4-9f85-26b863fac3dc.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsElevation2D · Building Elevation

> [rsMenu](./rsMenu) → **Architecture** → Building Elevation

[← Back to command index](/en/commands/)

**Function**: Draw level lines, labels and dimensions for an elevation or section. Group repeated floors and check the preview before placement.

**Run**: Enter `rsElevation2D` in the Rhino command line (opens a settings window).

## Panel guide

Enter separate groups for a tall ground floor and typical floors. For a 4.5 m ground floor with five 3 m floors above it, put the repeated group first and check the total on the right.

<ClientShot command file="rsElevation2D-en.png" alt="rsElevation2D · Building Elevation" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose above-ground or basement levels and set the outdoor ground elevation.
2. Enter storey height, count and optional use. Add the group or select an existing group and update it.
3. Move groups up or down. Check the preview, counts above and below ground and total height.
4. Click Generate and pick the drawing origin in Rhino.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Outdoor floor elevation | OutdoorGroundElevationMeters | double | -0.15 |  | Unit: meters, default -0.15m |
| Floor grouping (floor height) | FloorGroups.HeightMeters | double |  | >0 | Height of each group of floors, determined by default settings or user input |
| Floor grouping (number of floors) | FloorGroups.Count | integer |  | ≥1 | The number of repeated floors in this group of floors |
| Basement grouping (floor height) | BasementGroups.HeightMeters | double |  | >0 | The height of each underground floor is only effective when "underground floor" is selected in the floor area. |
| Basement grouping (number of floors) | BasementGroups.Count | integer |  | ≥1 | Number of basement floors |

**Output**: Floor and ground levels, labels, storey dimensions and overall height.

**Notes**: Enter floor uses for [area estimates](./rsBuildingArea2D). To make plans from a 3D model, use the [levels panel](./rsElevationPanel).
