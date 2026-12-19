# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMultiFlightStairs: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b264f22e-d4e0-5ceb-a932-6b7c156012bf.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b264f22e-d4e0-5ceb-a932-6b7c156012bf.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMultiFlightStairs · Multi-Flight Stairs (2D / 3D)

> [rsMenu](./rsMenu) → **Architecture** → Multi-Flight Stairs (2D / 3D)

[← Back to command index](/en/commands/)

::: info Version 2.0

Now includes the former rsPolylineStair2D workflow, sharing a path for 2D and 3D multi-flight stairs.

[View the 2.0 command changes](/en/commands/v2)

:::

**Function**: Lay out straight, L-shaped, U-shaped or multi-flight stairs using presets or a drawn path. Turn with a landing or winders.

![A 3D multi-flight stair along a jogged path](../../assets/rsMultiFlightStairs/image1.png)
*A multi-flight stair in 3D. Use the segment options to designate flights and landings along its path. This older example shows the result. See the current panel below.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsMultiFlightStairs` in the Rhino command line (opens a settings window).

## Panel guide

Use **L** or **U** for a regular turn. Along a curved atrium, choose **Custom** and draw an arc or pick an existing curve. The example shows 3D mode.

<ClientShot command file="rsMultiFlightStairs-en.png" alt="rsMultiFlightStairs · Multi-Flight Stairs (2D / 3D)" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose 2D or 3D and a layout preset. For a custom path draw a polyline, arc or freeform curve, or pick an existing curve.
2. Set path alignment, width and rise. Fix the going or target the riser. Assign runs and landings manually or alternate them automatically.
3. Finish the path and check ascent and side. Choose a landing or winders for turns and set the winder count where applicable.
4. Set slab and rail sizes in 3D and click Generate; edit parametric results in Properties.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Output mode | OutputMode | enum | 2D initially; then last successful mode | 2D / 3D | Switching affects subsequent drawing. Use object properties to change an existing object. |
| Path alignment | PathAlignment | enum | Center | Center / Left / Right | Side alignment resolves offsets at adjacent segment intersections. |
| Flight width / floor height | WidthFloor | group | 1.2 m / 3 m | Positive | Total rise is shared by all ascending steps. |
| Step control | StepMode | enum | Fixed tread 0.28 m | Fixed tread / Target rise (default 0.15 m) | Fixed treads absorb the remainder at the last step; target rise allocates steps by flight length and equalizes treads. |
| Segment classification | Segmentation | enum | Manual | Manual / Alternating | Alternating affects only new segments. Platforms remain level. |
| Ascent / side flip | Directions | group | Reverse ascent / No flip | Forward / Reverse ascent; optional side flip | Reversing ascent retains the footprint. |
| 3D slab / rail | ThicknessRail | group | 0.15 m / 0.9 m | Valid positive slab; rail 0 disables | 3D-only settings. |
| Create parametric stair object | GenerateObject | bool | On | On / Off (3D) | Enable property editing, or disable for ordinary Brep output. |
| Layout | Layout | Setting | Custom | Custom, straight, L, U, three flights | Choose the layout and follow the placement prompts. |
| Turn | Turn | Setting | Landing | Landing or winders | Set the step count for a winding turn. |

**Output**: Parametric 2D/3D multi-flight stairs or ordinary 3D Breps.

**Notes**: Dimensions are displayed in current Rhino model units; mm and m below describe equivalent physical sizes.

Create parametric stair object is enabled for 3D by default, saving the whole stair as an independent object. Use Stair parameters in Properties to edit dimensions or switch between 2D and 3D. Editing retains placement after moves, rotations, and uniform scaling. Disable the option for ordinary Breps.

Use `rsStairMake2D` for linework and `rsStairDupEdge` for edges. Use `rsStairToGeometry` when downstream tools require ordinary geometry; Undo restores the parametric object.

`rsPolylineStair2D` is merged into this entry, initially in 2D. Both dimensions share a layout without projecting 3D geometry.

`PointsOn` on 3D parametric objects edits the actual flight/platform path. Self-intersections, reversals, footprint overlaps, or segments too short for landings are rejected.

To switch an existing stair between 2D and 3D, choose the target representation in Stair Parameters and click the corresponding conversion button. Apply or cancel pending dimension edits first. Use [rsStairRailing](/en/commands/rsStairRailing) when a parametric 3D stair needs separate railings that follow its shape.

Use [Make2D](./rsStairMake2D) or [DupEdge](./rsStairDupEdge) to get linework while retaining the parametric object.
