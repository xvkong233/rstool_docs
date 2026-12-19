# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRandomPtsOnCrv: right-click the rsDivideCrvByRoundedCount button" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b35d546d-dd66-5374-afaa-162392f61154.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b35d546d-dd66-5374-afaa-162392f61154.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRandomPtsOnCrv · Random Points On Curve

> [rsMenu](./rsMenu) → **Curve** → Random Points On Curve

[← Back to command index](/en/commands/)

> Right-click the [rsDivideCrvByRoundedCount](./rsDivideCrvByRoundedCount) toolbar button to run this command. The two commands share the visible button icon.

**Function**: Scatter points along selected paths. For a less regular row of trees, try EvenRandom and filter out close neighbours.

**Run**: Enter `rsRandomPtsOnCrv` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsRandomPtsOnCrv/image1.png'
</script>

## Viewport example

Count is the total number of samples across the selection. The dots along the path are separate point objects.

<ClientShot command :image-src="viewportImage" file="rsRandomPtsOnCrv-en.png" alt="rsRandomPtsOnCrv · Random Points On Curve" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose the distribution during curve selection and press Enter.
2. Enter the total count, then the close-point tolerance. Use zero to keep all samples.
3. Read the actual point count in the command line. If too few remain, undo and reduce the tolerance.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Distribution | Distribution | Option | EvenRandom | EvenRandom or TrueRandom | TrueRandom allows clusters and is useful for large counts. |
| Count | Count | Number | 100 | Positive integer | Longer curves have a higher probability of receiving samples. |
| Close-point tolerance | Close-point tolerance | Number | 0.5 | Non-negative, model units | Filters by spatial distance. Removed samples are not replaced. |

**Output**: Adds the remaining points and retains the curves.

**Notes**: For equal intervals, use [rsDivideCrvByRoundedCount](./rsDivideCrvByRoundedCount).
