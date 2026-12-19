# <span class="rstool-command-icon rstool-command-icon--heading" title="rsOldTownRoof: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d4393881-7043-534e-99d5-9cc65a6159b0.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d4393881-7043-534e-99d5-9cc65a6159b0.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsOldTownRoof · Old Town Roof

> [rsMenu](./rsMenu) → **Architecture** → Old Town Roof

[← Back to command index](/en/commands/)

**Function**: Build pitched roofs from closed horizontal footprints. Define the roof outline first, then control rise with the pitch angle.

**Run**: Enter `rsOldTownRoof` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsOldTownRoof/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsOldTownRoof-en.png" alt="rsOldTownRoof · Old Town Roof" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Check each outline for gaps, overlapping edges and vertices at different elevations.
2. Select 1 to 64 closed outlines parallel to world XY. Curved outlines are processed as polylines.
3. Enter a pitch such as 30 degrees and inspect ridges and re-entrant corners.

## Example output

![rsOldTownRoof Old town roof generation results](../../assets/rsOldTownRoof/image1.png)
*Command line process: Pick one or more closed plane polylines as the roof outline → Enter the slope (degree) on the command line → Automatically generate a sloped roof along each polyline, and automatically seal holes and merge adjacent coplanar roofs*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Pitch | Pitch | Angle | 30° | 0.1°–89° | Enter degrees, not a percentage. |

**Output**: Pitched roofs from the selected outlines.

**Notes**: Allow for the eaves in the footprint. Use [rsRoofTile](./rsRoofTile) on each slope to add tiles.
