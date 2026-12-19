# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPaintBucket: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e58e31b3-fb14-56da-9e8b-ebe8af789907.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e58e31b3-fb14-56da-9e8b-ebe8af789907.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPaintBucket · Paint Bucket

> [rsMenu](./rsMenu) → **Material** → Paint Bucket

[← Back to command index](/en/commands/)

**Function**: Sample a finish once and click successive targets to apply it, for example to a row of cabinet doors.

**Run**: Enter `rsPaintBucket` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsPaintBucket/example.svg'
</script>

## Worked example

Sample the first panel and paint the other two. The cursor and command line indicate sampling or painting.

<ClientShot command :image-src="viewportImage" file="rsPaintBucket-en.png" alt="rsPaintBucket · Paint Bucket" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Click a source surface, polysurface, extrusion, mesh, SubD or block. Use a direct pick.
2. Check the name and click each target. Choose Repick to switch to another source.
3. Press Enter or Esc to finish. Both keep completed strokes. Use Rhino Undo to revert.

**Output**: Applies materials to whole ordinary objects. Painting a nested block member edits its shared definition.

**Notes**: **Other instances of the same definition change too.** Make a separate definition first for a single instance. Locked, read-only, linked or referenced content may reject painting.

The sample uses the effective material, including inherited or identifiable face materials. Pick another source if only the default is found. Targets keep their mapping. Try [rsAutoBoxMapping](./rsAutoBoxMapping) to correct the scale.
