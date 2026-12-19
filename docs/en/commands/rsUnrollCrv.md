# <span class="rstool-command-icon rstool-command-icon--heading" title="rsUnrollCrv: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/549f7ff1-3a2e-5359-99ec-74aa25c5dac8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/549f7ff1-3a2e-5359-99ec-74aa25c5dac8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsUnrollCrv · Straighten Curve

> [rsMenu](./rsMenu) → **Curve** → Straighten Curve

[← Back to command index](/en/commands/)

**Function**: Turn a curved path into a straight reference of the same length for dimensioning and comparison.

**Run**: Enter `rsUnrollCrv` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsUnrollCrv/image1.png'
</script>

## Viewport example

The original curve is black and the equal-length line is red. They start together. The apparent direction depends on the view.

<ClientShot command :image-src="viewportImage" file="rsUnrollCrv-en.png" alt="rsUnrollCrv · Straighten Curve" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one curve. To change the starting end, inspect or reverse its direction with Rhino Dir beforehand.
2. Locate the new line at the original start and compare both lengths with Length.

**Output**: Keeps the source and adds a straight line along positive world X from its start, matching its arc length.

**Notes**: The direction is independent of the current construction plane. A straight input already running along positive world X can coincide with the result.
