# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRainFlowSimulation: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f882ee83-483b-55bf-b0cf-d2a4d904138d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f882ee83-483b-55bf-b0cf-d2a4d904138d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRainFlowSimulation · Rain Flow Simulation

> [rsMenu](./rsMenu) → **Site & Terrain** → Rain Flow Simulation

[← Back to command index](/en/commands/)

**Function**: Trace likely downhill runoff paths from a set of starting points. Where paths converge, take a closer look at drainage.

**Run**: Enter `rsRainFlowSimulation` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsRainFlowSimulation/image1.png'
</script>

## Viewport example

The point array above the surface provides the starts. The polylines trace runoff on the terrain. Create the points in Rhino first and adjust settings at the command line.

<ClientShot command :image-src="viewportImage" file="rsRainFlowSimulation-en.png" alt="rsRainFlowSimulation · Rain Flow Simulation" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick a terrain mesh, surface or polysurface. For surface inputs, set the meshing precision when prompted.
2. Select Rhino point objects. They project along world Z. Points that miss the terrain are skipped.
3. Set step length and count. In winding gullies, try halving the step length and doubling the count before comparing paths.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Starting points | Starting points | Number | Pick points | 1–10,000 | Start with a sparse array and add points where needed. |
| Step length | Step length | Number | 1 m | Positive | Enter model units. Short steps follow local changes more closely. |
| Step count | Step count | Number | 50 | 1–100,000 | The total across all starts cannot exceed two million steps. Each run starts with the defaults. |

**Output**: Creates runoff polylines. At 0.5 m per step for 100 steps the nominal distance is 50 m. Paths may stop earlier.

**Notes**: Line density depends on the starting points. It does not measure water volume or depth. Use flow accumulation in [rsTerrainAnalysis](./rsTerrainAnalysis) for upstream catchment area.
