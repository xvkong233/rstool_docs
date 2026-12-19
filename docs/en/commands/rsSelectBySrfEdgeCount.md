# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSelectBySrfEdgeCount: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e0c68135-5032-5a0d-aefe-759c435815ca.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e0c68135-5032-5a0d-aefe-759c435815ca.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSelectBySrfEdgeCount · Select By Surface Edge Count

> [rsMenu](./rsMenu) → **Selection** → Select By Surface Edge Count

[← Back to command index](/en/commands/)

**Function**: Filter surfaces by their number of naked edge segments. Use three segments to separate simple triangular panels from four-sided ones.

**Run**: Enter `rsSelectBySrfEdgeCount` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsSelectBySrfEdgeCount/example.svg'
</script>

## Worked example

A naked edge borders only one face. The separate orange panels on the right each have three such segments.

<ClientShot command :image-src="viewportImage" file="rsSelectBySrfEdgeCount-en.png" alt="rsSelectBySrfEdgeCount · Select By Surface Edge Count" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Enter the naked edge count first. Press Enter to use 3.
2. Select surfaces or polysurfaces to filter and press Enter.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Naked segments | Naked segments | Number | 3 | Integer ≥ 1 | Counted per object. |

**Output**: Selects objects with exactly the requested total.

**Notes**: Shared seams do not count. Hole boundaries can contribute naked edges. A split straight edge counts as multiple segments.
