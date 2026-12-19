# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCurtain: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9e93cb0b-0233-5f2c-a082-f16654cc9fb9.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9e93cb0b-0233-5f2c-a082-f16654cc9fb9.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCurtain · Curtain wall (2D / 3D)

> [rsMenu](./rsMenu) → **Architecture** → Curtain wall (2D / 3D)

[← Back to command index](/en/commands/)

::: info Version 2.0

The unified curtain-wall window supports 2D and 3D. rsCurtainWall2D is a 2D shortcut; rsCurtainPlus remains separate.

[View the 2.0 command changes](/en/commands/v2)

:::

**Function**: Draw a curtain wall along a baseline. Set mullions and glass in plan or configure the style, grid and glass thickness in 3D. Use rsCurtainPlus for existing polysurfaces.

**Run**: Enter `rsCurtain` in the Rhino command line (opens a settings window).

## Panel guide

For the 3D wall shown, set the exterior side and height before dividing the facade. The 2D controls describe plan mullions and glazing.

<ClientShot command file="rsCurtain-en.png" alt="rsCurtain · Curtain wall (2D / 3D)" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose 2D or 3D and a drawing method.
2. In 2D set mullion spacing and glass position. In 3D set style, exterior side, height and base elevation, then set the vertical grid along the path and the horizontal grid up the height.
3. Draw a line or arc, or place control points and press Enter. Use Pick curve for an existing horizontal path. The source curve stays in place.
4. Click New start for another run and Finish when done.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Output mode | OutputMode | enum | 2D initially; then last successful mode | 2D / 3D | Switching affects subsequent drawing. Use object properties to change an existing object. |
| Drawing method | Drawing method | Option | Line | Line / Arc / Control point curve / Pick curve | Picking an existing curve keeps the original. |
| 2D mullion spacing | Spacing | double | 1200 mm | Positive | Controls mullion spacing along the plan path. |
| 2D mullion / glass clamp | Mullions2D | group | Width 40 / Depth 200 / Clamp 30 mm | Must fit the path and spacing | Glass can be outer, centered, or inner; outer is the default. |
| 3D height / base elevation | HeightElevation | group | 3000 mm / 0 | Height must fit the subdivisions | Each confirmed 3D baseline creates a separate curtain wall. |
| 3D grid | 3D grid | Option |  | Fixed spacing / Interval series / Count | Count specifies interior lines. Use three vertical lines for four columns. |
| 3D sections / frame / glass | Sections3D | group | Mullions and frame 50×100 mm; glass 12 mm | Sections must exceed tolerance and leave valid glass cells | Set face width/height and depth independently. |
| Curtain wall style | Curtain wall style | Option |  | Exposed / Concealed / Horizontal only / Vertical only / Point-fixed | Choose the style first, then adjust the relevant frames or fittings. |

**Output**: Parametric 2D or independent 3D curtain walls.

**Notes**: Dimensions are displayed in current Rhino model units; mm and m below describe equivalent physical sizes.

`rsCurtain` unifies simple 2D/3D curtain walls; `rsCurtainWall2D` remains a direct 2D shortcut. It starts in 2D and remembers the last successful mode.

A continuous 2D chain updates one parametric curtain wall; New chain creates another. In 3D, each confirmed baseline creates a separate parametric curtain wall. Switching mode retains completed objects, discards the unfinished baseline, and asks for a new start point.

This tool draws simple curtain walls along a path. Use the separate `rsCurtainPlus` for complex polysurface-based curtain walls.

Use [rsEditProfile](/en/commands/rsEditProfile) to revise an existing 3D curtain wall outline, or [rsWallAttach](/en/commands/rsWallAttach) to fit its top or base to a slab or surface.

## Choosing a grid

- **Fixed spacing** repeats a standard bay. Check the end bay and direction.
- **Interval series** suits a wider entrance between narrow bays.
- **Count** works when you know the number of panes. If the glass has too little room, use fewer divisions or smaller profiles.
