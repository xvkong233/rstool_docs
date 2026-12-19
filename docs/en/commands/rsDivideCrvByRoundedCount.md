# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDivideCrvByRoundedCount: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b35d546d-dd66-5374-afaa-162392f61154.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b35d546d-dd66-5374-afaa-162392f61154.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDivideCrvByRoundedCount · Divide Curve By Rounded Count

> [rsMenu](./rsMenu) → **Curve** → Divide Curve By Rounded Count

[← Back to command index](/en/commands/)

**Function**: Place division points near a target spacing without leaving a short final interval. For railing posts, set an approximate spacing and spread the intervals over the full run.

**Run**: Enter `rsDivideCrvByRoundedCount` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsDivideCrvByRoundedCount/example.svg'
</script>

## Worked example

For a 10 m open path with a requested spacing of 1.5 m, the diagram shows why you get seven intervals and eight points.

<ClientShot command :image-src="viewportImage" file="rsDivideCrvByRoundedCount-en.png" alt="rsDivideCrvByRoundedCount · Divide Curve By Rounded Count" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Set RefDistance during selection. Enter 1500 for 1.5 m in a millimetre model.
2. Choose whether to group points, select one or more curves and press Enter.
3. Check spacing along the curve. Each curve rounds independently, so actual spacing can vary.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| RefDistance | RefDistance | Number | Initially 1.5 m | Positive | Length divided by spacing is rounded to the nearest integer. Reduce spacing if the result is zero. |
| Group | Group | Option | Yes | Yes or no | Groups the points of each source separately. |

**Output**: Creates point objects and leaves the curves intact.

**Notes**: Check the actual spacing if a maximum applies. Rounding can produce intervals wider than the target.
