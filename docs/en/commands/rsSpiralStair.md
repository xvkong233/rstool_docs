# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSpiralStair: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ffc81f50-6de4-5034-9ea8-aaf47eee6d65.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ffc81f50-6de4-5034-9ea8-aaf47eee6d65.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSpiralStair · Spiral Stair

> [rsMenu](./rsMenu) → **Architecture** → Spiral Stair

[← Back to command index](/en/commands/)

::: info Version 2.0

Supports 2D and 3D parametric stairs with switching in Properties. Baseline control-point editing does not apply to spiral stairs.

[View the 2.0 command changes](/en/commands/v2)

:::

**Function**: Create spiral stairs or a continuous ramp around a base point. Set different bottom and top radii to flare the spiral.

![A spiral stair model in 3D](../../assets/rsSpiralStair/image1.png)
*Pick a base point, then set turns, radii and treads in the panel. This older example shows the result. See the current panel below.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsSpiralStair` in the Rhino command line (opens a settings window).

## Panel guide

Pick the base of the rotation axis, then choose stairs or a spiral ramp. Equal inner radii keep the spiral cylindrical. A larger top radius flares it outwards.

<ClientShot command file="rsSpiralStair-en.png" alt="rsSpiralStair · Spiral Stair" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run rsSpiralStair, pick the stair base point, then set parameters in the panel that opens.
2. Choose stairs or ramp. Enter turns, total rise, both inner radii and width. For stairs set the target riser.
3. For stairs choose standard or open treads. Check the slab, rails and winding direction. Flip if necessary, then generate.
4. For parametric results, edit dimensions or switch 2D/3D representation in Properties.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Turns | TurnCount | double | 1 | 0.01–1000 | Controls total revolutions. |
| Floor height / target rise | FloorRise | group | 4 m / 0.15 m | Floor height ≥ rise > 0 | The builder determines actual steps; there is no separate step-count input. |
| Bottom / top inner radius | Bottom / top inner radius | Setting | 1.5 m each | Positive | Radius varies with height. Add flight width for the outer radius. |
| Rail height / slab thickness | Rail height / slab thickness | Setting | 1.1 / 0.1 m | Metres | Enter dimensions in metres. |
| Type / flip | TypeFlip | group | Standard / No flip | Standard / Open treads; optional flip | Flip reverses winding direction. |
| Create parametric stair object | GenerateObject | bool | On | On / Off (3D) | Enable property editing, or disable for ordinary Brep output. |
| Width | Width | Setting | 1.5 m | Positive | Constant along the path. |
| Form | Form | Setting | Stair | Stair, spiral ramp | Ramp generates a continuous slope. |

**Output**: Spiral stair or ramp.

**Notes**: Enter lengths in metres.

Create parametric stair object is enabled for 3D by default, saving the whole stair as an independent object. Use Stair parameters in Properties to edit dimensions or switch between 2D and 3D. Editing retains placement after moves, rotations, and uniform scaling. Disable the option for ordinary Breps.

Use `rsStairMake2D` for linework and `rsStairDupEdge` for edges. Use `rsStairToGeometry` when downstream tools require ordinary geometry; Undo restores the parametric object.

The creation panel builds 3D stairs; switch to 2D from a parametric object in Properties. A dedicated plan algorithm draws outlines, treads, ascent arrows, and a break line. Break height controls the shown step level, with bounded outlines for multiple turns.

Spiral stairs do not currently provide baseline grips through `PointsOn`.

To switch an existing stair between 2D and 3D, choose the target representation in Stair Parameters and click the corresponding conversion button. Apply or cancel pending dimension edits first. Use [rsStairRailing](/en/commands/rsStairRailing) when a parametric 3D stair needs separate railings that follow its shape.

Use [Make2D](./rsStairMake2D) or [DupEdge](./rsStairDupEdge) to get linework while retaining the parametric object.
