# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMeshColorPaint: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b75ce78f-6052-57fe-ab68-0257e1227f90.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b75ce78f-6052-57fe-ab68-0257e1227f90.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMeshColorPaint · Mesh Brush

> [rsMenu](./rsMenu) → **Facade** → Mesh Brush

[← Back to command index](/en/commands/)

**Function**: Paint black and white vertex colors to control where [rsTileMeshBlendByColor](./rsTileMeshBlendByColor) favors A or B.

**Run**: Enter `rsMeshColorPaint` in the Rhino command line (opens a settings window).

## Panel guide

Check whether the brush paints black or white. Set the radius to span several rows of vertices before adjusting strength.

<ClientShot command file="rsMeshColorPaint-en.png" alt="rsMeshColorPaint · Mesh Brush" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select a mesh. A mesh without vertex colors starts white.
2. Drag to paint. Press Ctrl to switch colors and Ctrl + Z to undo a stroke.
3. Choose whether to smooth the transition. Press Enter or Finish to save, or Esc to discard.

## Example output

![The white mesh on the left is painted and smoothed three times. Each dot shows the resulting color of one vertex.](../../assets/rsMeshColorPaint/example.svg)
*The white mesh on the left is painted and smoothed three times. Each dot shows the resulting color of one vertex.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Radius | Radius | Number | About 2 m | Model units | Scale to the model. |
| Hardness / strength | Hardness / strength | Number | 0.5 / 0.5 | 0–1 each | Lower hardness softens the edges. |
| Smoothing passes / strength | Smoothing passes / strength | Number | 3 / 0.65 | When enabled | Smooths colors without moving vertices. |

**Output**: Updates the original vertex colors without changing the shape.

**Notes**: The brush affects only vertices within reach. If nothing changes, increase the radius or try a denser mesh.
