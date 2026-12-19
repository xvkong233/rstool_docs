# <span class="rstool-command-icon rstool-command-icon--heading" title="rsHairSystem: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ad492b7f-c60e-549f-ba3d-99e064df8adb.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ad492b7f-c60e-549f-ba3d-99e064df8adb.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsHairSystem · Hair System

> [rsMenu](./rsMenu) → **Mesh** → Hair System

[← Back to command index](/en/commands/)

**Function**: Grow carpet pile, short fur or hanging strands on a surface. Output centerlines for further editing.

**Run**: Enter `rsHairSystem` in the Rhino command line (opens a settings window).

## Panel guide

This panel uses Chinese labels. Choose a preset, then adjust length, spacing, bending and output. Spacing has a strong effect on strand count.

<ClientShot command file="rsHairSystem-en.png" alt="rsHairSystem · Hair System" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select surfaces, polysurfaces, meshes or SubD objects. Roots are distributed by render mesh area.
2. Use wide spacing to check direction, then adjust tilt, gravity and bend.
3. Check the cap, choose renderable strands or centerlines and generate.

## Example output

![A flat patch with 780 centerlines at a nominal length of 0.8 model units. Colors distinguish neighboring curves.](../../assets/rsHairSystem/result.png)
*A flat patch with 780 centerlines at a nominal length of 0.8 model units. Colors distinguish neighboring curves.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Length / spacing / root diameter | Length / spacing / root diameter | Number | 0.025 / 0.008 / 0.0008 m | Model units | Smaller spacing increases density. Root diameter sets thickness. |
| Tip size / length variation | Tip size / length variation | Number | 12% / 15% | Percent | Finer tips soften the silhouette. |
| Tilt / gravity / bend | Tilt / gravity / bend | Number | 12° / 25% / 12% | Shape | Gravity pulls toward negative world Z. |
| Segments / sides | Segments / sides | Number | 4 / 4 | Integers | Both increase the render mesh cost. |
| Strand cap | Strand cap | Number | 50000 | 1–200000 | Works with spacing to limit the output. |
| Preview / seed | Preview / seed | Number | 10% / 2026 | Preview settings | Change the seed for a different distribution. |

**Output**: Keeps the source and groups the new strand meshes or centerlines.

**Notes**: The preview shows a subset. Test length and spacing on a small patch before covering a floor.
