# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTileMeshBlend: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/462c3c2a-68f2-5b33-9dac-ecc23935be39.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/462c3c2a-68f2-5b33-9dac-ecc23935be39.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTileMeshBlend · Tile Mesh Blend

> [rsMenu](./rsMenu) → **Facade** → Tile Mesh Blend

[← Back to command index](/en/commands/)

**Function**: Vary a folded panel from shallow to deep across a grid. An attractor controls distance and a graph shapes the transition.

**Run**: Enter `rsTileMeshBlend` in the Rhino command line (opens a settings window).

## Panel guide

Load a library example to see the inputs. The reference polygon positions a unit and attractor curves drive blending. Pick one unit twice to repeat it. Distinct units reveal the blend controls.

<ClientShot command file="rsTileMeshBlend-en.png" alt="rsTileMeshBlend · Tile Mesh Blend" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick the target mesh and a closed triangular or quadrilateral polyline around the prototype.
2. Pick A and B. Reshape a copy of A to make B while retaining matching mesh or SubD control topology.
3. Pick attractors and try a straight graph before moving control points. To import a custom graph, use an open curve with both width and height in XY.
4. Check sampling and orientation at a few corners. Choose grouping and click Apply.

## Example output

![A straight attractor along the left of an 8 × 5 mesh drives 40 folded panels using face centers and a linear graph.](../../assets/rsTileMeshBlend/result.png)
*A straight attractor along the left of an 8 × 5 mesh drives 40 folded panels using face centers and a linear graph.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Sampling | Sampling | Option | Flowed A vertices | Vertices / Face center | Face center uses one value across each cell. |
| Orientation | Orientation | Option | Original | Original, 90°, 180°, 270° | Rotate the unit. Try unifying mesh UV if only some cells are misaligned. |
| Joining | Joining | Option | Separate | Join meshes / Merge by face index | Choose one. Merge matching face indices to assign materials to corresponding parts. |
| Hide target | Hide target | Option | Off | On / Off | Hide the base if it obscures the preview. |

**Output**: Creates an editable [rsMeshFacade](./rsMeshFacade) by default. Clear the option for ordinary meshes or SubD.

**Notes**: Library examples add input geometry to the model. After canceling the preview, use Rhino Undo to remove the loaded example.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116675823277532&bvid=BV1gTVf6SEWx&cid=38781780987&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="rsTileMeshBlend mesh paving hybrid connection teaching video"></iframe>
*rsTileMeshBlend mesh paving hybrid connection teaching video*
