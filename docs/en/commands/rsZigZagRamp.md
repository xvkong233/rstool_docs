# <span class="rstool-command-icon rstool-command-icon--heading" title="rsZigZagRamp: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b3b0ecc8-1e70-5b13-8b1c-06c350eb8632.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b3b0ecc8-1e70-5b13-8b1c-06c350eb8632.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsZigZagRamp · Zigzag Ramp

> [rsMenu](./rsMenu) → **Architecture** → Zigzag Ramp

[← Back to command index](/en/commands/)

**Function**: Generate ramp and side-rail surfaces along open polylines with real elevations, adjusting width, rail height, and left/right/center placement.

**Run**: Enter `rsZigZagRamp` in the Rhino command line (opens a settings window).

## Panel guide

The path supplies the rise. Check vertex elevations in a side view. A path at constant Z produces a flat surface.

<ClientShot command file="rsZigZagRamp-en.png" alt="rsZigZagRamp · Zigzag Ramp" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run rsZigZagRamp and click Select paths.
2. Select one or more open polylines with at least three vertices; Z coordinates provide elevations.
3. Set width, rail height, and Left/Right/Center placement and inspect the updating preview.
4. Click Generate. Source edits refresh the open-panel preview; previously generated output does not follow them automatically.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Ramp width | Width | double | 2 m | > model tolerance | Enter in current model units. |
| Rail height | HandrailHeight | double | 1.1 m | ≥0 | Zero or near-tolerance height produces only the ramp. |
| Placement | Placement | enum | Left | Left / Right / Center | Determines the side relative to path direction. |

**Output**: Open ramp surfaces and optional rail surfaces.

**Notes**: Dimensions are displayed in current Rhino model units; mm and m below describe equivalent physical sizes.

This remains a separate tool. Output consists of open ramp and rail surfaces rather than automatically thickened slabs. It supports modeling and does not automatically verify accessibility rules or perform road engineering.
