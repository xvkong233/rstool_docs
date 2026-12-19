# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTileMeshBlendByColor: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ff29ba89-dac7-5544-9c86-28be8aadc14f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ff29ba89-dac7-5544-9c86-28be8aadc14f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTileMeshBlendByColor · Generate Gradient Mesh Skin by Color

> [rsMenu](./rsMenu) → **Facade** → Generate Gradient Mesh Skin by Color

[← Back to command index](/en/commands/)

**Function**: Turn black and white vertex colors into relief. Paint darker around an entrance and assign the deeper prototype to dark areas.

**Run**: Enter `rsTileMeshBlendByColor` in the Rhino command line (opens a settings window).

## Panel guide

Colors come from the target vertices. Open the Vertex colors tab below to locate paint, sampling and inversion. Pick one unit twice to repeat it. Distinct units reveal the blend controls.

<ClientShot command file="rsTileMeshBlendByColor-en.png" alt="rsTileMeshBlendByColor · Generate Gradient Mesh Skin by Color" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick the target mesh and a closed triangular or quadrilateral polyline around the prototype.
2. Pick A and B. Reshape a copy of A to make B while retaining matching mesh or SubD control topology.
3. Launch [rsMeshColorPaint](./rsMeshColorPaint) to paint vertices. White favors A, black favors B and gray interpolates.
4. Check sampling and orientation at a few corners. Choose grouping and click Apply.

## Example output

![The target runs from black on the left to white on the right. Face-center sampling produces 40 panels that flatten toward the right.](../../assets/rsTileMeshBlendByColor/result.png)
*The target runs from black on the left to white on the right. Face-center sampling produces 40 panels that flatten toward the right.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Sampling | Sampling | Option | Flowed A vertices | Vertices / Face center | Face center uses one value across each cell. |
| Orientation | Orientation | Option | Original | Original, 90°, 180°, 270° | Rotate the unit. Try unifying mesh UV if only some cells are misaligned. |
| Joining | Joining | Option | Separate | Join meshes / Merge by face index | Choose one. Merge matching face indices to assign materials to corresponding parts. |
| Hide target | Hide target | Option | Off | On / Off | Hide the base if it obscures the preview. |

**Output**: Creates an editable [rsMeshFacade](./rsMeshFacade) by default. Clear the option for ordinary meshes or SubD.

**Notes**: Missing colors default to white. If everything looks like A, check vertex colors and inversion.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116675823277532&bvid=BV1gTVf6SEWx&cid=38781780987&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · Generate gradient skin by color (Tile Mesh Blend By Color) demonstration tutorial (Bilibili)"></iframe>
*RsTool · Generate gradient skin by color (Tile Mesh Blend By Color) demonstration tutorial (Bilibili)*
