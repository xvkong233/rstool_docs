# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFindCurveGaps: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b67dfb6d-4d31-5cbd-80b7-bf7194c39d62.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b67dfb6d-4d31-5cbd-80b7-bf7194c39d62.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFindCurveGaps · Find Curve Gaps

> [rsMenu](./rsMenu) → **Curve** → Find Curve Gaps

[← Back to command index](/en/commands/)

**Function**: Inspect loose ends in the viewport. Hover over an endpoint to see how it could be extended or trimmed before making a change.

**Run**: Enter `rsFindCurveGaps` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsFindCurveGaps/image1.png'
</script>

## Viewport example

Preselect curves to restrict the check. **With no eligible preselection, the tool scans visible, unlocked, valid non-reference curves in the document.** The 250 mm tolerance shown is an example.

<ClientShot command :image-src="viewportImage" file="rsFindCurveGaps-en.png" alt="rsFindCurveGaps · Find Curve Gaps" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Set Tolerance and zoom into a loose end. Blue marks an endpoint and red marks the one under the pointer.
2. Read the arrow and viewport prompt to check the direction and distance of each trim or extension. Cycle candidates with NextSolution.
3. Click to apply the current solution. Use UndoLast to reverse the last repair. Continue to other ends and press Enter to finish.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Tolerance | Tolerance | Number | Initially 10 mm | At least model tolerance | Converted to model units. Unitless documents start at 10. |
| DeleteShortCurves | DeleteShortCurves | Option | No | Yes or no | When enabled, click to delete a curve shorter than tolerance if it has no connection solution. |
| NextSolution | NextSolution | Option | As needed | Multiple candidates | Compare tangent extension, trimming to intersections and connecting to other ends. |
| UndoLast | UndoLast | Option | As needed | During this command | Reverses the most recent repair. |

**Output**: Each click applies a repair. Completed changes remain when you exit.

**Notes**: Leave short-curve deletion off when in doubt. For a batch of simple gaps, see [rsRepairOpenCurves](./rsRepairOpenCurves).
