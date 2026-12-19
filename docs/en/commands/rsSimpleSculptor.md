# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSimpleSculptor: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/57e3d22e-6358-5779-8395-1bedac49cca4.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/57e3d22e-6358-5779-8395-1bedac49cca4.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSimpleSculptor · Quick Sculpting Tool

> [rsMenu](./rsMenu) → **Mesh** → Quick Sculpting Tool

[← Back to command index](/en/commands/)

**Function**: Brush a mesh to build up ridges, dig hollows or level a patch. Start with broad strokes and refine the slope with a smaller brush.

**Run**: Enter `rsSimpleSculptor` in the Rhino command line (opens a settings window).

## Panel guide

Choose a mode at the top, then adjust the stroke, boundary and symmetry. Enable subdivision when the mesh lacks enough vertices for a small brush.

<ClientShot command file="rsSimpleSculptor-en.png" alt="rsSimpleSculptor · Quick Sculpting Tool" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Keep a backup and select one editable mesh.
2. Choose Raise, Lower or Flatten and drag with the left mouse button.
3. Press Ctrl + Z to undo a stroke. Press Enter or click Finish to apply, or Cancel to discard.

## Example output

![Repeated raise dabs build a mound. Subdivision is off so you can track the original vertices.](../../assets/rsSimpleSculptor/result.png)
*Repeated raise dabs build a mound. Subdivision is off so you can track the original vertices.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Radius / displacement | Radius / displacement | Number | 1 m / 0.1 m | Model units | Radius controls reach and displacement sets relief. |
| Radius variation | Radius variation | Option | Fixed | Fixed, smooth random, grow, shrink | Initial factors run from 0.5 to 1.5 over six radii. |
| Strength / hardness | Strength / hardness | Number | 0.55 / 0.35 | Brush settings | Combine with six profiles for depth and edge control. |
| Quad subdivision after stroke | Quad subdivision after stroke | Option | On | On / Off | Starts at level 2 with a minimum length of 0.25 m. |

**Output**: Finishing replaces the source mesh.

**Notes**: Reduce strength for lighter strokes. For stepped edges, increase the radius or choose a gentler falloff.
