# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRepairOpenCurves: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/123b2116-1005-5452-8420-e4aed93d53fe.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/123b2116-1005-5452-8420-e4aed93d53fe.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRepairOpenCurves · Repair Open Curves

> [rsMenu](./rsMenu) → **Curve** → Repair Open Curves

[← Back to command index](/en/commands/)

**Function**: Join broken outlines by endpoint distance. This is useful for imported CAD linework that looks continuous but cannot form a closed boundary.

**Run**: Enter `rsRepairOpenCurves` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsRepairOpenCurves/example.svg'
</script>

## Worked example

For a 0.3 mm gap in a millimetre model, try 0.5. **The selection is rebuilt with the first input curve’s attributes.** Process layers or colours separately if you need to preserve them.

<ClientShot command :image-src="viewportImage" file="rsRepairOpenCurves-en.png" alt="rsRepairOpenCurves · Repair Open Curves" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select the pieces of one outline. Exclude intentional openings such as doorways.
2. Set Threshold just above the gap size and press Enter.
3. Inspect the joins and use Rhino SelOpenCrv to locate paths that remain open.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Threshold | Threshold | Number | Model absolute tolerance | Positive | Joins neighbouring curves first, then tries to close remaining ends within the threshold. |

**Output**: Replaces the whole selection with repaired curves. Larger gaps can remain open.

**Notes**: For crowded endpoints, inspect individual solutions with [rsFindCurveGaps](./rsFindCurveGaps) before increasing the threshold.
