# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCirclePacking: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/431e5c6f-ae50-5bcf-a76a-6e85241edade.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/431e5c6f-ae50-5bcf-a76a-6e85241edade.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCirclePacking · Circle Packing

> [rsMenu](./rsMenu) → **Physical** → Circle Packing

[← Back to command index](/en/commands/)

**Function**: Pack circles of varying sizes on a surface to study a perforation pattern. Distribute centres automatically or use grayscale to guide the radii.

**Run**: Enter `rsCirclePacking` in the Rhino command line (opens a settings window).

## Panel guide

Review Points, Radii and texture, then Simulation. Select the target first to get a sized preview.

<ClientShot command file="rsCirclePacking-en.png" alt="rsCirclePacking · Circle Packing" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select a mesh, surface, polysurface, extrusion or SubD to start automatic distribution.
2. Set the count and radii. Check grayscale direction when using a texture, then regenerate points as needed.
3. Inspect the preview. Reduce count or radii if circles crowd each other. Bake the curves and close.

## Example output

![Solver example with 58 seed points on a rectangle and circles after 350 steps with boundary constraints.](../../assets/rsCirclePacking/result.png)
*Solver example with 58 seed points on a rectangle and circles after 350 steps with boundary constraints.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Random points | Random points | Number | 200 | 1–20000 | More points leave less room per circle. |
| Radii | Radii | Option | Area and count | Minimum to maximum | Editing either value disables automatic sizing. |
| Grayscale influence | Grayscale influence | Number | 1 | 0–1 | 0 for random and 1 for grayscale only. |
| Relaxation | Relaxation | Number | 0.2 | 0.01–0.5 | Controls centre movement. |
| Iteration limit | Iteration limit | Number | 1500 | 1–1000000 | Caps the total steps. |
| Steps per frame | Steps per frame | Number | 5 | 1–100 | Work between redraws. |

**Output**: Creates circular curves for subsequent cutting operations.

**Notes**: Boundary constraints also consider holes. Circles in tight spaces may shrink below the minimum. Check clearances before cutting.
