# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMeshRelax: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/fdafa3b9-9467-5185-9d09-908df7059437.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/fdafa3b9-9467-5185-9d09-908df7059437.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMeshRelax · Mesh Relax

> [rsMenu](./rsMenu) → **Mesh** → Mesh Relax

[← Back to command index](/en/commands/)

**Function**: Spread crowded vertices across a mesh while keeping its border in place.

**Run**: Enter `rsMeshRelax` in the Rhino command line (opens a settings window).

## Panel guide

Check vertex and fixed border counts above the controls. Watch the wires and pause when the spacing looks right.

<ClientShot command file="rsMeshRelax-en.png" alt="rsMeshRelax · Mesh Relax" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick one mesh and check its pinned vertex count.
2. Start the preview and watch the spacing. Pause and reduce steps per frame if it changes too quickly.
3. If relief flattens, reset and reduce smoothing. Confirm when ready.

## Example output

![A 14 × 9 grid after 85 steps. The uneven interior settles while the border stays fixed.](../../assets/rsMeshRelax/result.png)
*A 14 × 9 grid after 85 steps. The uneven interior settles while the border stays fixed.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Target length scale | Target length scale | Number | 0.75 | 0.1–5 | Relative to median edge length. |
| Spring / smoothing | Spring / smoothing | Number | 0.1 / 0.05 | 0–2 each | Springs adjust lengths and smoothing pulls toward nearby vertices. |
| Damping | Damping | Number | 0.85 | 0–0.99 | Higher values retain more motion. |
| Steps per frame | Steps per frame | Number | 3 | 1–30 | Reduce to inspect intermediate states. |

**Output**: Creates a mesh on the current layer and hides the source. Closing without confirmation restores the original.

**Notes**: Relaxation moves vertices. To change face count, try [rsTriRemesh](./rsTriRemesh) first.
