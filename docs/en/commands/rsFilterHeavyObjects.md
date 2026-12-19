# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFilterHeavyObjects: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/477fdf09-1b3a-5d5d-8822-0fe041d3ca4a.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/477fdf09-1b3a-5d5d-8822-0fe041d3ca4a.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFilterHeavyObjects · Filter Heavy Objects

> [rsMenu](./rsMenu) → **Assist** → Filter Heavy Objects

[← Back to command index](/en/commands/)

**Function**: Locate likely display bottlenecks by isolating the highest-ranked geometry and blocks.

**Run**: Enter `rsFilterHeavyObjects` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsFilterHeavyObjects/example.svg'
</script>

## Worked example

Ranking estimates geometric complexity. A single entry may represent multiple instances.

<ClientShot command :image-src="viewportImage" file="rsFilterHeavyObjects-en.png" alt="rsFilterHeavyObjects · Filter Heavy Objects" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Review the total and the first 20 entries in the prompt.
2. Enter the number to keep. Enter 0 or press Esc to inspect the ranking only.
3. Inspect the isolated set. Other editable objects are hidden. Use Undo to reverse this.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Number of entries retained | keepCount | integer | (user input) | 1~total number of entries | Only keep the top N entries by weight and hide the rest. |

**Output**: Sort by geometric complexity weight, retain only the heaviest N objects/tiles (and their layers), hide the rest

**Notes**: Weights are estimated by mesh vertices/faces, Brep faces/edges/vertices, curve control points, etc.; tiles are recursively accumulated by definition
