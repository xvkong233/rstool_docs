# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFitArcChain: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/593bb4c2-4e92-500d-9443-ed2230b625b8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/593bb4c2-4e92-500d-9443-ed2230b625b8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFitArcChain · Fit Tangent Arc Chain

> [rsMenu](./rsMenu) → **Curve** → Fit Tangent Arc Chain

[← Back to command index](/en/commands/)

**Function**: Approximate a freeform outline with tangent arcs and lines. For a curved façade, try a panel count first, then refine radii and deviation for fabrication.

**Run**: Enter `rsFitArcChain` in the Rhino command line (opens a settings window).

## Panel guide

The first view sets the segment count. The second limits deviation, constrains actual radii to two decimal places and enables radius dimensions on the same example curve.

<ClientShot command file="rsFitArcChain-en.png" alt="rsFitArcChain · Fit Tangent Arc Chain" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one or more curves. Decide whether to control the number of segments, the length of each one or the maximum deviation.
2. Choose a mode, set its values and click Update Preview. Green to red indicates increasing error. White dots mark tangent joins and the red line locates the maximum error.
3. Review lengths and deviations. Set radius precision, endpoint constraints and dimensions if needed. Update the preview again and create the curves.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Segments per curve | Segments per curve | Number | 6 | Open 2–64, closed 3–64 | Applies per curve. Tighter bends can receive more segments. |
| Minimum / maximum length | Minimum / maximum length | Number | Estimated from selection | Positive, maximum ≥ minimum | Constrain each segment to a fabrication range. |
| Target maximum deviation | Target maximum deviation | Number | Estimated from selection | Positive | Limit the largest distance from the original. |
| Radius precision | Radius precision | Option | Unrestricted | Free or 0–8 decimals | Constrains the actual radii in model units. |
| Fix open endpoints | Fix open endpoints | Option | On | With radius precision | End arcs can relax the radius constraint to preserve endpoints. |
| Dimension arc radii | Dimension arc radii | Option | Off | On or off | Adds a radius dimension to each arc. |

**Output**: Keeps the originals and adds fitted curves with optional radius dimensions.

**Notes**: If there is no solution, try unrestricted radii first. Then try more segments or a wider range of lengths.
