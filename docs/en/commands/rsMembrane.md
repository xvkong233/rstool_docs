# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMembrane: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7bfbaa6e-c495-5beb-b52f-136ad6722454.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7bfbaa6e-c495-5beb-b52f-136ad6722454.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMembrane · Membrane Form Finding

> [rsMenu](./rsMenu) → **Physical** → Membrane Form Finding

[← Back to command index](/en/commands/)

**Function**: Study a tensile canopy by fixing selected mesh locations and observing the sag under spring forces and gravity.

**Run**: Enter `rsMembrane` in the Rhino command line (opens a settings window).

## Panel guide

Start with a rectangular mesh anchored at four corners. Watch the low point as you vary gravity.

<ClientShot command file="rsMembrane-en.png" alt="rsMembrane · Membrane Form Finding" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Create point objects at the corners. Select the mesh and at least two anchor points.
2. Enable live preview and gradually increase gravity. Compare edge curvature with mid-span sag.
3. Generate to keep the new mesh.

## Example output

![Solver example. Original mesh at left and four anchored corners with 1.5 m/s² downward acceleration at right.](../../assets/rsMembrane/result.png)
*Solver example. Original mesh at left and four anchored corners with 1.5 m/s² downward acceleration at right.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Elasticity | Elasticity | double | 50.0 | 0 – 1000, in increments of 5, 1 decimal place | Anti-shrinkage ability; the larger it is, the closer it is to the original side length, and the weaker the shrinkage. |
| Gravity | Gravity | double | 0.0 | 0 – 1000 (m/s²) in increments of 0.5, 2 decimal places | Gravity acceleration along world-Z, allowed to be 0 |

**Output**: Creates the relaxed mesh.

**Notes**: Hide the source during preview. For a raised centre and fixed perimeter, try [rsBubble](./rsBubble).
