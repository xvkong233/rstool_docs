# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSelectSubDEdgeDirection: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9bd0119e-e2ab-5aa4-9eba-9461a5589bd6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9bd0119e-e2ab-5aa4-9eba-9461a5589bd6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSelectSubDEdgeDirection · Select SubD Edge Direction

> [rsMenu](./rsMenu) → **SubD Assist** → Select SubD Edge Direction

[← Back to command index](/en/commands/)

**Function**: Pick one SubD control edge and select the matching direction throughout its connected quad region for a batch crease edit.

**Run**: Enter `rsSelectSubDEdgeDirection` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsSelectSubDEdgeDirection/example.svg'
</script>

## Worked example

One horizontal seed selects multiple rows across the patch. On curved cages the connections between faces determine direction.

<ClientShot command :image-src="viewportImage" file="rsSelectSubDEdgeDirection-en.png" alt="rsSelectSubDEdgeDirection · Select SubD Edge Direction" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Preselect one SubD control edge or pick it after starting the command.
2. If several were preselected, specify the seed and inspect the highlights.

**Output**: Selects the matching edges without changing the cage.

**Notes**: Direction propagates through quads. Non-quads interrupt traversal. Start a second selection beyond them if needed.
