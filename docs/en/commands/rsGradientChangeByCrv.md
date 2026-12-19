# <span class="rstool-command-icon rstool-command-icon--heading" title="rsGradientChangeByCrv: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d210a791-fb38-5e23-b5a0-0a504fcb36d2.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d210a791-fb38-5e23-b5a0-0a504fcb36d2.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsGradientChangeByCrv · Gradient Change By Curve

> [rsMenu](./rsMenu) → **Transform** → Gradient Change By Curve

[← Back to command index](/en/commands/)

**Function**: Use a guide curve to vary louvre rotation along a row. Distance can also drive gradual changes in size and position.

**Run**: Enter `rsGradientChangeByCrv` in the Rhino command line (opens a settings window).

## Panel guide

Pick targets and attractors, then set near and far values under **Rotation** or another transform. The **Trend** tab below controls where the change is concentrated.

<ClientShot command file="rsGradientChangeByCrv-en.png" alt="rsGradientChangeByCrv · Gradient Change By Curve" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick a row of louvers as targets and a diagonal line as the attractor.
2. Enable rotation, choose an axis and try 0° near and 60° far. Disable scale and move to isolate rotation.
3. Add a point near the middle of the trend graph and drag it to see which louvers change most.
4. Review the preview, choose whether to hide the originals and click Apply Transform.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Scale | Scale | Option |  | 0.001–1000 | Set independent factors for the near and far ends. 1 keeps the original size. |
| Rotation | Rotation | Option |  |  | Choose the axis and both endpoint angles. |
| Move | Move | Option |  |  | Select a direction and set near and far distances. |
| Jitter | Jitter | Option |  | 0–100 | Set the overall trend first. Keep the seed fixed to compare different strengths. |
| Trend | Trend | Option |  |  | X goes from near to far. Y controls the blend between the two values. |

**Output**: Transformed objects.

**Notes**: Distance is measured from each bounding box center to the nearest attractor. For selection alone use [rsGradientSelcectByCrv](./rsGradientSelcectByCrv).
