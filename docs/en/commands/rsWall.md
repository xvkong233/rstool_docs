# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWall: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/5bdc5dd8-c655-5558-81ce-4212e1c6f673.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/5bdc5dd8-c655-5558-81ce-4212e1c6f673.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWall · Wall (2D / 3D)

> [rsMenu](./rsMenu) → **Architecture** → Wall (2D / 3D)

[← Back to command index](/en/commands/)

::: info Version 2.0

The unified wall window supports 2D and 3D. rsWall2D opens the same panel initially in 2D.

[View the 2.0 command changes](/en/commands/v2)

:::

**Function**: Draw 2D or 3D walls in one panel. Use Center for a grid line or choose Left or Right to keep a particular face aligned when changing thickness.

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsWall` in the Rhino command line (opens a settings window).

## Panel guide

The panel shows 3D mode. Choose a baseline before setting thickness. When tracing a building outline, draw a short test segment to check the side.

<ClientShot command file="rsWall-en.png" alt="rsWall · Wall (2D / 3D)" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose 2D drawing or 3D model at the top.
2. Set thickness and baseline. Choose a hatch for plan walls or height and base elevation for 3D.
3. Draw lines or three-point arcs. For a control point curve, place the controls and press Enter. Use Pick curve for one existing horizontal path or Convert curves for several.
4. Use New start to draw elsewhere. Click Finish and close when done.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Output mode | OutputMode | enum | 2D initially; then last successful mode | 2D / 3D | Switching affects subsequent drawing. Use object properties to change an existing object. |
| Drawing method | Drawing method | Option | Line | Line / Arc / Control point curve / Pick curve | Control points shape the curve. Existing paths must be horizontal. |
| Wall thickness | Width | double | 200 mm | > model tolerance | Enter a thickness or use a preset button. |
| Baseline and offset | Baseline | group | Center / 0 | Center / Left / Right; signed offset | Left and right follow drawing direction; positive offset is left. Thickness edits preserve the chosen baseline. |
| 2D fill | Fill | group | No fill | None / Solid / document hatch patterns | Set scale and rotation for the 2D hatch. |
| Height and base elevation | Height and base elevation | Length | 3000 mm / current construction plane | Height above model tolerance | A manually entered base elevation is absolute. |

**Output**: Independent parametric 2D or 3D walls.

**Notes**: Switching dimensions keeps completed walls and discards the unfinished segment. To convert existing walls, use Wall representation in Properties and click Convert selected walls.

## Actions in the panel

- **Edit walls** applies thickness and fill to existing plan walls. For thickness alone use [rsWall2DProperties](./rsWall2DProperties).
- **Cut openings** uses closed solids on 3D walls. **Successful cutters are deleted.** Copy any solids you need to keep first.
- **Remove cuts** fills custom cuts and preserves hosted openings. It does not bring deleted cutters back.

## Wall tops, bases and elevation outlines

Use [rsWallAttach](/en/commands/rsWallAttach) to fit one end of a 3D wall to an existing slab or sloping roof. For an arc, sloping outline or a curtain wall inserted into a shaped opening, use [rsEditProfile](/en/commands/rsEditProfile). Use [rsWall2DProperties](/en/commands/rsWall2DProperties) to give several 2D walls the same thickness.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=115871892641774&bvid=BV1nw6QB5EBX&cid=35308962903&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · Smart Wall (Wall) Demonstration Teaching (Bilibili)"></iframe>
*RsTool · Smart Wall (Wall) Demonstration Teaching (Bilibili)*
