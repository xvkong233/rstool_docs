# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTerrainAnalysis: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/311c0425-1455-5f95-aaa9-8685c9ff199c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/311c0425-1455-5f95-aaa9-8685c9ff199c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTerrainAnalysis · Terrain Analysis

> [rsMenu](./rsMenu) → **Site & Terrain** → Terrain Analysis

[← Back to command index](/en/commands/)

**Function**: Colour terrain by elevation, slope, drainage or suitability. To explore building sites, find gentle slopes first and cross-check ponding risk and orientation.

**Run**: Enter `rsTerrainAnalysis` in the Rhino command line (opens a settings window).

## Panel guide

Choose a metric and read colours against the numeric legend. The second view shows the hemisphere setting for building orientation and a custom low, middle and high colour ramp.

<ClientShot command file="rsTerrainAnalysis-en.png" alt="rsTerrainAnalysis · Terrain Analysis" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select a terrain mesh, surface or polysurface. For a surface or polysurface, specify meshing precision when prompted.
2. Select the analysis type and colour ramp. For building orientation, set the hemisphere of the site.
3. Preview the result, check the legend and generate. For a comparison, run each metric on the same terrain and toggle the results.

## Example output

![Example of coloured terrain and its legend. See the current controls above.](../../assets/rsTerrainAnalysis/image1.jpg)
*Example of coloured terrain and its legend. See the current controls above.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Surface meshing precision | Surface meshing precision | Number | Initially 1 m | Up to 1 million vertices | Enter model units. Mesh inputs skip this step. |
| Metric | Metric | Option | Elevation | 11 modes | See the groups below for what each metric measures. |
| Colour ramp | Colour ramp | Option | Choose in panel | Red-yellow-green, green, orange-yellow-blue, greyscale or custom | Set separate colours for low, middle and high values. |
| Legend labels | Legend labels | Number | 3 | 2–20 | More labels show intermediate values without changing the analysis. |
| Hemisphere | Hemisphere | Option | Northern | Northern or Southern | Only affects orientation suitability. It favours south in the northern hemisphere and north in the southern hemisphere. |

**Output**: Creates a coloured mesh and numeric legend for the selected metric.

**Notes**:

### Choosing among the 11 modes

- **Landform.** Elevation shows height, aspect shows direction and slope shows steepness. Concavity compares local heights. Roughness measures variation in surface normals in degrees. Positive curvature suggests a valley, negative curvature a ridge.
- **Water.** Flow accumulation measures contributing upstream surface area, not water volume. Ponding risk (0–100) highlights depressions. Erosion risk indicates where runoff may scour the ground.
- **Site comparison.** Buildability weights slope (60%), roughness (20%) and ponding risk (20%). Building orientation suitability (0–100) weights aspect (50%), slope (35%) and roughness (15%). Use these scores for screening and check local conditions separately.
