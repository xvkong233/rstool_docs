# <span class="rstool-command-icon rstool-command-icon--heading" title="rsLoftCurvesPairs: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/67341c0c-abc6-5485-9d83-56f6bdab301e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/67341c0c-abc6-5485-9d83-56f6bdab301e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsLoftCurvesPairs · Loft Curve Pairs

> [rsMenu](./rsMenu) → **Surface** → Loft Curve Pairs

[← Back to command index](/en/commands/)

**Function**: Loft successive pairs of sections into separately editable spans, for example on a curved roof.

**Run**: Enter `rsLoftCurvesPairs` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsLoftCurvesPairs/example.svg'
</script>

## Worked example

The middle section is shared. Picking A, B and C in order produces A–B and then B–C.

<ClientShot command :image-src="viewportImage" file="rsLoftCurvesPairs-en.png" alt="rsLoftCurvesPairs · Loft Curve Pairs" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Arrange sections along the structure. Check their directions and the seams of closed profiles.
2. Pick at least two curves in order. Individual picks give better control over the sequence than window selection.
3. Press Enter to loft. If surfaces twist, check the directions and selection order of neighbouring curves.

## Example output

![Computed example. Five arches of alternating heights form four individually coloured roof spans.](../../assets/rsLoftCurvesPairs/result.png)
*Computed example. Five arches of alternating heights form four individually coloured roof spans.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Output**: Creates separate lofts between adjacent sections and keeps the inputs.

**Notes**: Four curves give three candidate spans. Run twice if you only need A–B and C–D.
