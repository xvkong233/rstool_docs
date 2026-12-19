# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCircularizeSubD: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/45f4b7b0-ada6-533b-94c4-914c8db8b138.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/45f4b7b0-ada6-533b-94c4-914c8db8b138.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCircularizeSubD · Circularize SubD

> [rsMenu](./rsMenu) → **SubD Assist** → Circularize SubD

[← Back to command index](/en/commands/)

**Function**: Round an uneven SubD opening or end using its existing control net.

**Run**: Enter `rsCircularizeSubD` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsCircularizeSubD/example.svg'
</script>

## Worked example

An eight-point loop before and after circularization. The dashed circle guides the eye and solid lines are control edges.

<ClientShot command :image-src="viewportImage" file="rsCircularizeSubD-en.png" alt="rsCircularizeSubD · Circularize SubD" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select SubD vertices, edges or faces. With points or edges alone, form an unbranched closed loop.
2. Press Enter to fit a plane and reposition points for each connected region.
3. Compare the cage and smooth surface for pinched faces around the opening.

**Output**: Updates the SubD and reports region and control point counts.

**Notes**: Each region needs at least three points. If fitting fails, check for missing edges, crossings or nearly collinear points.
