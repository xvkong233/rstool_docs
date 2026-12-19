# <span class="rstool-command-icon rstool-command-icon--heading" title="rsGradientSelcectByCrv: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e8c466b6-9044-5af3-a5ca-a53a0367ba9c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e8c466b6-9044-5af3-a5ca-a53a0367ba9c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsGradientSelcectByCrv · Gradient Select By Curve

> [rsMenu](./rsMenu) → **Selection** → Gradient Select By Curve

[← Back to command index](/en/commands/)

**Function**: Select a gradually varying share of objects with distance from a curve. For a perforated panel, select more circles near an edge to make holes denser there.

**Run**: Enter `rsGradientSelcectByCrv` in the Rhino command line (opens a settings window).

## Panel guide

The panel uses Chinese labels. Pick candidates and curves first. Adjust bias, seed and proximity, then check the preview count.

<ClientShot command file="rsGradientSelcectByCrv-en.png" alt="rsGradientSelcectByCrv · Gradient Select By Curve" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick the circles as candidates and press Enter. Then pick one or more attractor curves.
2. Distant circles are favored by default. Enable the near option to concentrate holes along the edge.
3. Move bias left to increase selection probability. Reshuffle to try a different pattern and confirm when ready.

## Example output

![The blue line is the attractor. Orange selections become denser away from the line with the default direction.](../../assets/rsGradientSelcectByCrv/example.svg)
*The blue line is the attractor. Orange selections become denser away from the line with the default direction.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Bias | Bias | Number | 0 | −50–50 | Adjusts probability, not a fixed count. |
| Seed | Seed | Number | 1 | 1–999999 | Keep objects, curves and settings unchanged to reproduce a pattern. |

**Output**: Selects the previewed objects for subsequent scaling, recoloring or cutting.

**Notes**: Distances run from bounding box centers to the nearest curve. If all distances are equal, reversing proximity has no effect.
