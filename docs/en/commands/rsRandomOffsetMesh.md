# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRandomOffsetMesh: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/91967b83-0b41-501d-b343-47fa884b966c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/91967b83-0b41-501d-b343-47fa884b966c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRandomOffsetMesh · Random Offset Mesh

> [rsMenu](./rsMenu) → **Mesh** → Random Offset Mesh

[← Back to command index](/en/commands/)

**Function**: Offset individual faces of a single mesh by different amounts for a stepped facade. Each Ngon is treated as one cell.

**Run**: Enter `rsRandomOffsetMesh` in the Rhino command line (opens a settings window).

## Panel guide

Pick meshes, set the thickness interval and choose a direction. Enable solids for closed panels or disable them for offset faces.

<ClientShot command file="rsRandomOffsetMesh-en.png" alt="rsRandomOffsetMesh · Random Offset Mesh" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick one or more meshes in Rhino and press Enter.
2. Set the limits and direction. Check normals or reverse the offset if panels project inward.
3. Inspect the sides and corners in the preview and generate.

## Example output

![Positive offsets from 0.05 to 0.9 model units per face. The side walls reveal the changes in depth.](../../assets/rsRandomOffsetMesh/result.png)
*Positive offsets from 0.05 to 0.9 model units per face. The side walls reveal the changes in depth.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Min / max thickness | Min / max thickness | Number | 0.1 / 1 m | 0 ≤ min ≤ max | Solids require a positive maximum. |
| Direction | Direction | Option | Positive | Positive / Negative / Centered | Centered splits the thickness equally. |
| Solid / UnweldMesh | Solid / UnweldMesh | Option | On / On | On / Off | Close the sides and sharpen shading independently. |

**Output**: Adds grouped results and keeps the input.

**Notes**: For one offset per surface object, use [rsRandomOffsetSrf](./rsRandomOffsetSrf).
