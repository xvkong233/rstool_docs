# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSmartPipe: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c4e5d093-724b-5963-be79-6c2c83ba6cf0.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c4e5d093-724b-5963-be79-6c2c83ba6cf0.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSmartPipe · Smart Pipe

> [rsMenu](./rsMenu) → **Architecture** → Smart Pipe

[← Back to command index](/en/commands/)

**Function**: Build round pipes or rectangular ducts from centre lines. Group routes by size and preview bends, transitions and branches before writing the network to Rhino.

**Run**: Enter `rsSmartPipe` in the Rhino command line (opens a settings window).

## Panel guide

This view shows the lower part of the round pipe page. Scroll up for sizes. The current panel also supports **rectangular ducts** with width and height fields.

<ClientShot command file="rsSmartPipe-en.png" alt="rsSmartPipe · Smart Pipe" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. In the modelling tab choose round pipe or rectangular duct. Set diameter and wall thickness for pipes, or width, height and wall thickness for ducts.
2. Pick existing centre lines by size or draw a route. Add separate groups for other sizes. Select a group and apply changes to update it.
3. For routing around obstacles, set clash clearance in the statistics tab before running automatic routing on the modelling tab.
4. Inspect the preview at bends and branches. Check the loaded network and automatically detected connections for the scope of the update.
5. Create or update the network. Select the parts and run rsPipeSchedule to review quantities.

## Parameters

### Assigning pipe specifications

Each centerline group has its own diameter and thickness. Picking a line again replaces its previous specification rather than duplicating it.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Outer diameter | outerDiameter | double | 100 mm, converted to document units | Positive; constrained by wall thickness and model tolerance | Actual outside diameter, not nominal DN. Assign different specifications by group. |
| Wall thickness | wallThickness | double | 4 mm, converted to document units | Thickness and inner radius must each exceed twice model tolerance | An actual bore must remain; a small diameter or excessive thickness prevents generation. |

### Bends and preview

Connections use actual 3D intersections, not projected crossings. Elbows, reducers, tees, and crosses depend on valid intersections, angles, and sufficient straight-run length.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Bend radius / maximum outer diameter | bendRadiusRatio | double | 1.5 | 1–20 | Larger ratios make gentler bends but require longer centerline segments. |

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Section | Section | Setting | Round pipe | Round pipe / rectangular duct | Apply the new section to the intended group. |
| Duct width and height | Duct width and height | Setting | Current size | Positive | Rectangular ducts support elbows, reducers, tees and crosses. |
| Clash clearance | Clash clearance | Setting | Statistics tab | Model units | Used by automatic routing. |

**Output**: Round pipes or rectangular ducts and their fittings.

**Notes**: If lines are too short, angles too tight, or dimensions too close to model tolerance, adjust the centerlines or reduce pipe size/bend radius and preview again. Generated objects carry RSTool.Pipe data for [rsPipeSchedule](./rsPipeSchedule). Later scaling or direct geometry edits do not automatically update those recorded values.

## Start a new network or join an existing one

The status area distinguishes the network you loaded, the centerlines you picked, and existing groups discovered for automatic joining. Turning off auto-join removes those discovered groups from the current scope and keeps explicitly loaded objects and selected lines. If the scope expands just before generation, review the updated preview and confirm again.

## Revising a network

Load the network on the editing tab. To resize one group, select it before applying the specification. Use the accessories tab for rectangular duct dampers and insulation. Check the branches again in the viewport.
