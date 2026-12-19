# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSplitCrvAtIntersection: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/73675e04-1f36-52bb-afcc-07284518b1c5.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/73675e04-1f36-52bb-afcc-07284518b1c5.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSplitCrvAtIntersection · Split Curve At Intersection

> [rsMenu](./rsMenu) → **Curve** → Split Curve At Intersection

[← Back to command index](/en/commands/)

**Function**: Split curves wherever they intersect one another. At a crossroads you can then select each approach independently.

**Run**: Enter `rsSplitCrvAtIntersection` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsSplitCrvAtIntersection/example.svg'
</script>

## Worked example

Two curves intersect on the left. The four pieces on the right are offset for clarity. Their actual ends stay at the intersection.

<ClientShot command :image-src="viewportImage" file="rsSplitCrvAtIntersection-en.png" alt="rsSplitCrvAtIntersection · Split Curve At Intersection" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select every curve involved, including any curve you might normally use as a cutter.
2. Press Enter. Each pair is checked at model tolerance. Both ends of a shared interval are also considered for splitting.
3. Click one segment beside the crossing to verify that it can be selected independently.

**Output**: Replaces the selection with curve pieces. Even an input with no internal cut may be recreated with the same shape.

**Notes**: If a plan crossing stays intact, check Z heights. The tool tests intersections between different curves. Use [rsCleanUpOverlappingCurves](./rsCleanUpOverlappingCurves) to remove duplicates.
