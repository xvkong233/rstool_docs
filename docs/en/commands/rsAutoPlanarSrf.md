# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAutoPlanarSrf: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3837080f-034d-5a02-b232-be07ba3deeec.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3837080f-034d-5a02-b232-be07ba3deeec.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAutoPlanarSrf · Auto Planar Surface

> [rsMenu](./rsMenu) → **Surface** → Auto Planar Surface

[← Back to command index](/en/commands/)

**Function**: Turn enclosed regions in planar linework into separate surfaces. For a floor plan, fill the rooms you need and leave the courtyard open.

**Run**: Enter `rsAutoPlanarSrf` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsAutoPlanarSrf/example.svg'
</script>

## Worked example

Select directly in the Rhino viewport. Colours distinguish the intended surfaces in this diagram. The dashed region is deselected.

<ClientShot command :image-src="viewportImage" file="rsAutoPlanarSrf-en.png" alt="rsAutoPlanarSrf · Auto Planar Surface" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select the outlines and dividers and press Enter. Check the reported plane and region counts, along with any unresolved issues.
2. All preview regions start selected. Click to toggle individual areas. For just a few rooms, use SelectNone and pick them one by one.
3. If a region is missing, check gaps. Increase MaxGap for small breaks or use EditCurves for individual repairs. Check holes and selection count before pressing Enter.

## Example output

![Computed example. An outline, an inner loop and three dividers produce four faces with a courtyard on the left. Colour distinguishes the results.](../../assets/rsAutoPlanarSrf/result.png)
*Computed example. An outline, an inner loop and three dividers produce four faces with a courtyard on the left. Colour distinguishes the results.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| MaxGap | MaxGap | Number | Initially 10 times tolerance | At least model tolerance | Limits automatic gap repair. |
| SelectAll / SelectNone | SelectAll / SelectNone | Option | All | All, none or individual toggles | Click a preview face to toggle it. |
| EditCurves | EditCurves | Option | Optional | Current selection | Opens the [gap repair](./rsFindCurveGaps) workflow for this selection. |

**Output**: Creates separate planar surfaces and retains the source curves.

**Notes**: **Local repairs edit the source curves.** Confirmed repairs survive cancelling the surface preview and can be undone separately. Keep MaxGap small near intentional openings.
