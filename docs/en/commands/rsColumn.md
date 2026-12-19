# <span class="rstool-command-icon rstool-command-icon--heading" title="rsColumn: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/23105178-03fc-477b-b451-b717c955d025.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/23105178-03fc-477b-b451-b717c955d025.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsColumn · Place Column

> [rsMenu](./rsMenu) → **Architecture** → Place Column

[← Back to command index](/en/commands/)

**Function**: Place round or rectangular parametric columns directly, from two points or along a wall.

**Run**: Enter `rsColumn` in the Rhino command line (opens a settings window).

## Panel guide

Set the section and height once for a row of columns. Use wall alignment for rectangular columns that follow the wall.

<ClientShot command file="rsColumn-en.png" alt="rsColumn · Place Column" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose a round or rectangular section, enter its diameter or width and depth, and set the height and base elevation.
2. Click a position in Direct mode. For an oriented placement, use Two Points or position the column along a recognized wall in Align to Wall mode.
3. Place as many columns as needed and choose Finish. Select any resulting column to edit it in Properties.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Section | Section | option |  | Round, rectangular | Enter the diameter for a round column or the width and depth for a rectangular one. |
| Height and base elevation | Height and base elevation | option |  |  | Set the base elevation first. Height is measured from the foot of the column. |
| Placement | Placement | option |  |  | For direct placement, enter the angle of a rectangular column. For two-point placement, pick a direction point. Wall alignment follows the wall line. |

**Output**: Individually selectable and editable parametric columns.

**Notes**: Manual rotation applies to rectangular columns in Direct mode. The second point or the wall direction sets the orientation in the other placement modes. Use [rsColumnToGeometry](/en/commands/rsColumnToGeometry) when a downstream command needs a standard Brep.

Use [Make2D](./rsColumnMake2D) or [DupEdge](./rsColumnDupEdge) to get linework while retaining the parametric object.

## Orienting rectangular columns

For a known angle, use direct placement and enter it before picking a location. On a skewed grid, pick a base point and then a second point along the grid line. Along a wall, use wall alignment and check the long side in preview.
