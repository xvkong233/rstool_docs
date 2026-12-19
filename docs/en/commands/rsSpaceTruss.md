# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSpaceTruss: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/56c85556-c5ac-5f07-9ee7-85f3c15904be.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/56c85556-c5ac-5f07-9ee7-85f3c15904be.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSpaceTruss · Space Truss

> [rsMenu](./rsMenu) → **Architecture** → Space Truss

[← Back to command index](/en/commands/)

**Function**: Build a single- or double-layer space frame on a mesh. Choose round or square members on a single layer or specify upper and lower nodes separately.

**Run**: Enter `rsSpaceTruss` in the Rhino command line (opens a settings window).

## Panel guide

Start from a mesh. The example shows a double layer. Set separation before editing the two node families. Switch to single layer for square tubes.

<ClientShot command file="rsSpaceTruss-en.png" alt="rsSpaceTruss · Space Truss" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick the base mesh for the frame.
2. For a single layer choose round or square members. For two layers choose the connection, offset and nodes.
3. Use the displayed units to size members and nodes. Check member count, node positions and clearances in the preview.
4. Choose whether to join members and nodes separately, then apply.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Structure | Structure | Setting | Double | Single / double | Controls which member and node settings appear. |
| Double layer mode | Double layer mode | Setting | Corresponding nodes | Corresponding / face diagonals + dual top | Compare the top chord patterns. |
| Single-layer member | Single-layer member | Setting | Round | Round / square | Set width and height separately for square tubes. |
| Square tube node | Square tube node | Setting | Sphere | Sphere, cylinder, box, radial ribs, double plate | Adjust plates as the selected type requires. |
| Gap / offset | Gap / offset | Setting | 0 / 1 m | Panel units | Inspect distance and direction between layers. |
| Pipe / node radius | Pipe / node radius | Setting | 0.03 / 0.08 m | Positive | Radii use model units. |
| Lower A / upper B | Lower A / upper B | Setting | Sphere | Sphere, sleeves, polyhedral hub, spatial ribs | Size the sleeves, hub or ribs as applicable. |
| Join members and nodes separately | Join members and nodes separately | Setting | On | On / off | Keep members and nodes separate or disable to edit individual pieces. |

**Output**: Generate single/double-layer space grid (rods and nodes) based on basic Mesh

**Notes**: Test node styles on a small mesh patch before applying them to a complete roof.
