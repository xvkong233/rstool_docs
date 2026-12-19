# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTerrainBalance: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/77da3c1d-4854-5235-85d9-2bc25e5997a6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/77da3c1d-4854-5235-85d9-2bc25e5997a6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTerrainBalance · Earthwork Balance

> [rsMenu](./rsMenu) → **Site & Terrain** → Earthwork Balance

[← Back to command index](/en/commands/)

**Function**: Compare existing and proposed terrain to locate cut and fill and see whether excavated material could cover the fill volume.

**Run**: Enter `rsTerrainBalance` in the Rhino command line (opens a settings window).

## Panel guide

Check coverage before reading the volumes. **The screenshot uses illustrative values.** Both terrains cover 950 of the 1,000 m² study area. The remaining 50 m² is excluded from the volumes.

<ClientShot command file="rsTerrainBalance-en.png" alt="rsTerrainBalance · Earthwork Balance" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick the existing meshes and press Enter. Then pick the proposed meshes and press Enter. Each set can contain several meshes.
2. Pick a closed boundary to study a specific plot. Press Enter to skip it and use the union of both terrain footprints as the reference.
3. Check the missing area. Orange indicates cut and green indicates fill. Check the two elevation datums before interpreting the net volume and balance result.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Net tolerance | Net tolerance | Number | 1 m³ | Non-negative | The result is balanced if the absolute net volume is within tolerance. This changes the verdict only, leaving terrain unchanged. |
| Annotations | Annotations | Option | Summary and dots on | Optional height labels | Turn on height labels for local checks. |

**Output**: Volumes include only overlapping terrain. Net volume equals cut minus fill. A positive value indicates surplus material and a negative value indicates a deficit.

**Notes**: In the example, 128 m³ of cut minus 116 m³ of fill leaves 12 m³ of surplus. This exceeds the 1 m³ tolerance. Reversing the selection order swaps cut and fill.
