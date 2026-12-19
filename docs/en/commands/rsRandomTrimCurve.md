# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRandomTrimCurve: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/66c69789-a95f-5b0a-bc0b-869fff4e02f0.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/66c69789-a95f-5b0a-bc0b-869fff4e02f0.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRandomTrimCurve · Random Trim Curve

> [rsMenu](./rsMenu) → **Curve** → Random Trim Curve

[← Back to command index](/en/commands/)

**Function**: Shorten the ends of curves by random amounts for uneven screens, railings or decorative lines. Trim just the top ends to keep the base level.

**Run**: Enter `rsRandomTrimCurve` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsRandomTrimCurve/image1.png'
</script>

## Viewport example

The bottom row shows the original curves and the top row shows the result. **The command edits the originals.** Use Rhino Dir to check each direction first.

<ClientShot command :image-src="viewportImage" file="rsRandomTrimCurve-en.png" alt="rsRandomTrimCurve · Random Trim Curve" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select curves and press Enter. For a level base, orient each curve from bottom to top first.
2. Set the minimum and maximum trim lengths in model units. Choose Start, End or Both.
3. Press Enter to trim. For top-only variation on upward curves, choose End.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| MinLength / MaxLength | MinLength / MaxLength | Number | 1 / 2 | Non-negative | These lengths are removed. Reversed limits are swapped automatically. |
| Mode | Mode | Option | Both | Start, End or Both | Both ends sample independently. A range of 1 to 2 removes 2 to 4 in total in Both mode. |

**Output**: Replaces each trimmed input with its shorter result.

**Notes**: Curves are skipped when the total trim would use up their entire length. Reduce the range if short curves remain unchanged.
