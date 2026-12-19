# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRandomOffsetSrf: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/a7e47a26-fbc0-5f9b-a4ba-2c0bcf75fefe.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/a7e47a26-fbc0-5f9b-a4ba-2c0bcf75fefe.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRandomOffsetSrf · Random Offset Surfaces

> [rsMenu](./rsMenu) → **Surface** → Random Offset Surfaces

[← Back to command index](/en/commands/)

**Function**: Give panels different depths along their normals, for example on a feature wall. You can also give the offsets solid thickness.

**Run**: Enter `rsRandomOffsetSrf` in the Rhino command line (opens a settings window).

## Panel guide

Each object receives one random thickness. Separate the panels into individual objects for independent variation.

<ClientShot command file="rsRandomOffsetSrf-en.png" alt="rsRandomOffsetSrf · Random Offset Surfaces" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Click Pick Objects, select surfaces or polysurfaces and press Enter.
2. Set minimum and maximum thickness in model units. Preview the positive side and check source normals if the direction looks wrong.
3. Check side closure and corner joins, review the success count and click Generate.

## Example output

![Computed example. Fifteen panels offset to different depths along positive normals. Colours distinguish the solids.](../../assets/rsRandomOffsetSrf/result.png)
*Computed example. Fifteen panels offset to different depths along positive normals. Colours distinguish the solids.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Minimum / maximum | Minimum / maximum | Number | 0.1 / 1 m | 0 < minimum ≤ maximum | Initial values are converted to model units. Use equal limits for uniform depth. |
| Direction | Direction | Option | Positive | Positive, negative or centred | Use Dir to check inconsistent normals. |
| Solid / extend | Solid / extend | Option | Both on | Independent switches | Solid attempts to close sides. Extend deals with joins between adjacent faces. |

**Output**: Keeps the originals and groups the successful offset surfaces or solids.

**Notes**: Centred mode splits the total thickness. For 20 mm it offsets 10 mm each way. Each object keeps the same random proportion while the panel stays open.
