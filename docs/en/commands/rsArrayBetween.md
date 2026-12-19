# <span class="rstool-command-icon rstool-command-icon--heading" title="rsArrayBetween: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/4b1c0c69-ec16-57cf-957a-b072758a4030.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/4b1c0c69-ec16-57cf-957a-b072758a4030.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsArrayBetween · Array Between

> [rsMenu](./rsMenu) → **Transform** → Array Between

[← Back to command index](/en/commands/)

**Function**: Copy objects at even intervals between two points. Divide an 8 m span into four to add a column every 2 m.

**Run**: Enter `rsArrayBetween` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsArrayBetween/example.svg'
</script>

## Worked example

The original stands at A. The four copies include the last column at B.

<ClientShot command :image-src="viewportImage" file="rsArrayBetween-en.png" alt="rsArrayBetween · Array Between" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select objects to copy and pick a starting reference.
2. Pick the end reference, adjust divisions and review the preview.
3. Press Enter to create the copies and keep the originals.

## Example output

![Rhino Perspective viewport: yellow balloon dog shaped object (bottom left 1 + several yellow copies) and a long list of black balloon dogs evenly copied and arranged diagonally (rsArrayBetween array result)](../../assets/rsArrayBetween/image1.png)
*Figure 1: rsArrayBetween array effect. In the Rhino Perspective viewport (Perspective label in the upper left corner, coordinate axis in the lower left corner): there is a yellow balloon dog-shaped object in the lower left corner and several yellow copies (input/reference) around it, and about 10+ copies of the black balloon dog are evenly arranged along the diagonal from the lower left to the upper right - this is exactly the array result of the command to copy the specified number of copies evenly in the direction connecting the two reference points (starting point, end point); the spacing is determined by the distance and quantity parameters of the two reference points, and the original object remains yellow as a reference*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Divisions | Divisions | Number | 10 | ≥ 1 | Adds one copy at the end of each interval. |

**Output**: Copy and generate a specified number of object arrays evenly along the direction connecting the starting and ending reference points.

**Notes**: Use distinct reference points. A reference away from the source preserves that offset in each copy.
