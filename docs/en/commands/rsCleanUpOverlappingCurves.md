# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCleanUpOverlappingCurves: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/37cf7b52-52f5-5158-b0c6-39d2369295ce.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/37cf7b52-52f5-5158-b0c6-39d2369295ce.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCleanUpOverlappingCurves · Clean Up Overlapping Curves

> [rsMenu](./rsMenu) → **Curve** → Clean Up Overlapping Curves

[← Back to command index](/en/commands/)

**Function**: Find duplicate and partially overlapping linework after a CAD import. Preview which originals would be removed and which spans would be merged.

**Run**: Enter `rsCleanUpOverlappingCurves` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsCleanUpOverlappingCurves/example.svg'
</script>

## Worked example

The left diagram offsets the two lines to reveal the overlap. On the right, **thick orange indicates originals to remove and thin blue indicates proposed merged curves.**

<ClientShot command :image-src="viewportImage" file="rsCleanUpOverlappingCurves-en.png" alt="rsCleanUpOverlappingCurves · Clean Up Overlapping Curves" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Preselect editable curves or pick them at the prompt. Choose AllEditableCurves only to check the entire document.
2. Confirm the scope and count at the command line. Press Esc during analysis to cancel.
3. Compare the orange and blue previews. Review the keep, removal and creation counts. Press Enter to apply or Esc to cancel.

**Output**: Leaves unaffected objects in place and applies the removals and replacements confirmed in the preview.

**Notes**: A single crossing has no shared length. To cut the paths at a crossing, use [rsSplitCrvAtIntersection](./rsSplitCrvAtIntersection).
