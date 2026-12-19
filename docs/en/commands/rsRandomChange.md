# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRandomChange: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/67585763-8501-5acc-87a7-d81f550baafc.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/67585763-8501-5acc-87a7-d81f550baafc.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRandomChange · Random Change

> [rsMenu](./rsMenu) → **Transform** → Random Change

[← Back to command index](/en/commands/)

**Function**: Vary rotation and size of existing trees, seats or stones around their individual base centres.

**Run**: Enter `rsRandomChange` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsRandomChange/example.svg'
</script>

## Worked example

For rotation only set both scales to 1. To retain orientation set the angle range to zero.

<ClientShot command :image-src="viewportImage" file="rsRandomChange-en.png" alt="rsRandomChange · Random Change" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select objects and set the angle range and both scale limits.
2. Press Enter and inspect clearances between objects.

## Example output

![Rhino Perspective viewport: an entire array of regular cubic boxes (about 13×10 small white squares arranged at equal intervals and of the same size), the original state before the rsRandomChange operation](../../assets/rsRandomChange/image1.png)
*Figure 1: rsRandomChange before operation. The Rhino Perspective viewport (Perspective label in the upper left corner, red and green coordinate axes in the lower left/lower right corner) is a neatly arranged array of cubic cubes: about 13 columns × 10 rows, a total of 130 small white squares, arranged equidistantly along the ground grid, each block has the same size and posture (the edges are aligned with the XYZ axis), without any random disturbance - this is the input reference state of the rsRandomChange command*

![Rhino Perspective viewport: the same square array, each square has different sizes, different postures, and slightly shifted positions, random rotation + random scaling effect after rsRandomChange operation](../../assets/rsRandomChange/image2.png)
*Figure 2: After rsRandomChange operation. The same array of about 130 cubic blocks, each block has been given an independent random rotation angle (based on the lower center of each object's bounding box, rotating in place) and a random scaling ratio (default 0.8-1.2 (retain two decimal places): The overall size of the blocks is different, the postures are different, and the top faces are also oriented in different directions. Some blocks are displaced closer to each other, and some are sparser. The original regular and rigid array of blocks is broken, showing an organic sense of randomness; each object is modified on the spot and historical records are retained.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Angle range | AngleRange | double | 180 | >=0 | The upper limit of random rotation angle (degrees), actual rotation = PI*(angle/180)*rand (lastAngleRangeNum memory, default 180) |
| Minimum zoom value | MinimumScale | double | 0.8 | >=0.01 | Random scaling lower limit (lastMinScaleNum memory) |
| Maximum zoom value | MaximumScale | double | 1.2 | >=0.01 | Random scaling upper limit (lastMaxScaleNum memory) |

**Output**: Rotates and scales each object independently.

**Notes**: Random rotation is based on the lower center of each object's bounding box; scaling is kept to two decimal places.
