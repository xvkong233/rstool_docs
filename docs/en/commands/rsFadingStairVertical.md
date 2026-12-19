# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFadingStairVertical: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/a1cce2f9-310f-53b8-9a13-4a5b823f4b36.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/a1cce2f9-310f-53b8-9a13-4a5b823f4b36.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFadingStairVertical · Vertical Fading Stair

> [rsMenu](./rsMenu) → **Architecture** → Vertical Fading Stair

[← Back to command index](/en/commands/)

**Function**: Create a fading stair between two curves with upright risers that diminish in height.

![rsFadingStairVertical · Vertical gradient staircase effect](../../assets/rsFadingStairVertical/image1.png)
*Compare the orientation of the risers to the regular fading stair.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsFadingStairVertical` in the Rhino command line (opens a settings window).

## Panel guide

Select two curves. The vertical fade starts at the centre. Try Left or Right and inspect the transition from the side.

<ClientShot command file="rsFadingStairVertical-en.png" alt="rsFadingStairVertical · Vertical Fading Stair" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick two base curves in sequence to open the stair panel.
2. Set the step count. Choose left, centre or right, or enter a value from 0 to 1.
3. Orbit to inspect the orange preview. Click Generate to keep it or Cancel to discard it.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Step count | Step count | Integer | 12 | 1–999 | Try fewer steps first on complex curves. |
| Fade position | Fade position | Number | 0.5 | 0–1 | Left is 0, centre is 0.5 and right is 1. |

**Output**: Vertical evanescent staircase Brep

**Notes**: For a sloping transition, compare [rsFadingStair](./rsFadingStair).
