# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCurveSlope: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ce14bfc9-9210-55b0-acbd-65dd503f2156.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ce14bfc9-9210-55b0-acbd-65dd503f2156.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCurveSlope · Curve Slope

> [rsMenu](./rsMenu) → **Curve** → Curve Slope

[← Back to command index](/en/commands/)

**Function**: Grade a path uniformly along its world XY projection. Enter a percentage for a ramp or use known endpoint elevations to distribute the rise.

**Run**: Enter `rsCurveSlope` in the Rhino command line (opens a settings window).

## Panel guide

The example uses a 5% grade. Check S (start) and E (end) in the viewport, then read their Z values below. **Enable Keep original curves for comparison. The default replaces them.**

<ClientShot command file="rsCurveSlope-en.png" alt="rsCurveSlope · Curve Slope" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one or more open paths. Split closed curves where the grade should begin.
2. Use endpoint elevations if the ends differ in height. For level paths enter a slope or a height difference. Reverse swaps the starting end in manual modes.
3. Inspect elevation and grade errors. Choose a method, decide whether to keep the input and click Apply.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Height source | Height source | Option | Depends on endpoints | Endpoints, slope or rise | Automatic mode is preferred when all curves have an endpoint difference above tolerance. |
| Slope | Slope | Number | 5% | Signed percentage | Enter 5 to rise 1 m over a 20 m plan path. |
| Height difference | Height difference | Number | Estimated from selection | Model units | Use a negative value for a lower end. |
| Method | Method | Option | Accuracy first | Accuracy first or preserve control points | Preserving control points approximates the slope. Check the reported errors. |

**Output**: Updates the input curves or creates graded copies.

**Notes**: Grade uses the length of the projected path. The straight distance between endpoints can underestimate the run on a winding route.
