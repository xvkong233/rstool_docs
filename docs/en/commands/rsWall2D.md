# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWall2D: menu icon shared with rsWall" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/5bdc5dd8-c655-5558-81ce-4212e1c6f673.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/5bdc5dd8-c655-5558-81ce-4212e1c6f673.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWall2D · 2D Wall Shortcut

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

::: info Version 2.0

This shortcut is retained. It opens the unified wall panel initially in 2D, and the panel also allows switching to 3D.

[View the 2.0 command changes](/en/commands/v2)

:::

> Enter `rsWall2D` in Rhino. This entry shares the icon of [rsWall](./rsWall).

**Function**: Start walls in plan. Trace existing linework or draw new walls with a specified thickness.

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsWall2D` in the Rhino command line (opens a settings window).

## Panel guide

This opens [rsWall](./rsWall) in 2D. Check which side takes the wall thickness before tracing the plan.

<ClientShot command file="rsWall2D-en.png" alt="rsWall2D · 2D Wall Shortcut" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. The panel starts in 2D drawing mode. Switch to 3D if needed.
2. Set thickness and baseline. Choose a hatch for plan walls or height and base elevation for 3D.
3. Draw lines or three-point arcs. For a control point curve, place the controls and press Enter. Use Pick curve for one existing horizontal path or Convert curves for several.
4. Use New start to draw elsewhere. Click Finish and close when done.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| OutputMode | OutputMode | Option | 2D | 2D / 3D | This shortcut starts in 2D. Switching affects subsequent drawing. |
| Drawing method | Drawing method | Option | Line | Line / Arc / Control point curve / Pick curve | Control points shape the curve. Existing paths must be horizontal. |
| Wall thickness | Width | double | 200 mm | > model tolerance | Enter a thickness or use a preset button. |
| Baseline and offset | Baseline | group | Center / 0 | Center / Left / Right; signed offset | Left and right follow drawing direction; positive offset is left. Thickness edits preserve the chosen baseline. |
| 2D fill | Fill | group | No fill | None / Solid / document hatch patterns | Set scale and rotation for the 2D hatch. |
| Height and base elevation | Height and base elevation | Length | 3000 mm / current construction plane | Height above model tolerance | A manually entered base elevation is absolute. |

**Output**: Parametric 2D walls, or 3D walls after switching modes.

**Notes**: Switching dimensions keeps completed walls and discards the unfinished segment. To convert existing walls, use Wall representation in Properties and click Convert selected walls.

## Actions in the panel

- **Edit walls** applies thickness and fill to existing plan walls. For thickness alone use [rsWall2DProperties](./rsWall2DProperties).
- **Cut openings** uses closed solids on 3D walls. **Successful cutters are deleted.** Copy any solids you need to keep first.
- **Remove cuts** fills custom cuts and preserves hosted openings. It does not bring deleted cutters back.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=117020293078799&bvid=BV1y2GG6kEBm&cid=40504723234&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="rsWall2D 2D wall teaching video"></iframe>
*rsWall2D 2D wall teaching video*
