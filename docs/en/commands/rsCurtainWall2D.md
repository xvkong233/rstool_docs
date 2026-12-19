# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCurtainWall2D: menu icon shared with rsCurtain" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9e93cb0b-0233-5f2c-a082-f16654cc9fb9.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9e93cb0b-0233-5f2c-a082-f16654cc9fb9.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCurtainWall2D · 2D Curtain Wall Shortcut

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

::: info Version 2.0

This shortcut is retained. It opens the unified curtain-wall panel initially in 2D, and the panel also allows switching to 3D.

[View the 2.0 command changes](/en/commands/v2)

:::

> Enter `rsCurtainWall2D` in Rhino. This entry shares the icon of [rsCurtain](./rsCurtain).

**Function**: Draw mullions and glazing along a plan path to check spacing and glass alignment.

**Run**: Enter `rsCurtainWall2D` in the Rhino command line (opens a settings window).

## Panel guide

This opens [rsCurtain](./rsCurtain) in 2D. Switch to 3D at the top before drawing if you need solids.

<ClientShot command file="rsCurtainWall2D-en.png" alt="rsCurtainWall2D · 2D Curtain Wall Shortcut" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Start in 2D and choose a drawing method.
2. In 2D set mullion spacing and glass position. In 3D set style, exterior side, height and base elevation, then set the vertical grid along the path and the horizontal grid up the height.
3. Draw a line or arc, or place control points and press Enter. Use Pick curve for an existing horizontal path. The source curve stays in place.
4. Click New start for another run and Finish when done.

## Example output

![rsCurtainWall2D · 2D curtain wall extension preview: A section of the generated L-shaped curtain wall (black line segment + outward short diagonal mullions) in the Rhino viewport. The second section in the upper right corner is previewing the extension with an orange rubber line. The length label 7.0066 m is displayed with the cross cursor.](../../assets/rsCurtainWall2D/image1.png)
*rsCurtainWall2D When extending the curtain wall along the center line, the Rhino viewport uses an orange rubber line to preview the next section in real time based on the generated curtain wall (black wall line + equidistantly spaced outward short diagonal vertical mullions) with a length label (7.0066 m in the upper right corner of the picture) in the Rhino viewport, which facilitates control of the curtain wall length and angle according to the design segment.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| OutputMode | OutputMode | Option | 2D | 2D / 3D | This shortcut starts in 2D. |
| Drawing method | Drawing method | Option | Line | Line / Arc / Control point curve / Pick curve | Picking an existing curve keeps the original. |
| 2D mullion spacing | Spacing | double | 1200 mm | Positive | Controls mullion spacing along the plan path. |
| 2D mullion / glass clamp | Mullions2D | group | Width 40 / Depth 200 / Clamp 30 mm | Must fit the path and spacing | Glass can be outer, centered, or inner; outer is the default. |
| 3D height / base elevation | HeightElevation | group | 3000 mm / 0 | Height must fit the subdivisions | Each confirmed 3D baseline creates a separate curtain wall. |
| 3D grid | 3D grid | Option |  | Fixed spacing / Interval series / Count | Count specifies interior lines. Use three vertical lines for four columns. |
| 3D sections / frame / glass | Sections3D | group | Mullions and frame 50×100 mm; glass 12 mm | Sections must exceed tolerance and leave valid glass cells | Set face width/height and depth independently. |
| Curtain wall style | Curtain wall style | Option |  | Exposed / Concealed / Horizontal only / Vertical only / Point-fixed | Choose the style first, then adjust the relevant frames or fittings. |

**Output**: Parametric 2D curtain walls.

**Notes**: Dimensions follow document units. A continuous 2D run remains one parametric object. Switching modes keeps completed geometry and requests a new start. Use [rsCurtainPlus](./rsCurtainPlus) for complex surfaces.
