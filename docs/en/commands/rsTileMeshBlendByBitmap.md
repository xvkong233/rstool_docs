# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTileMeshBlendByBitmap: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c0934825-8918-573f-a4f8-d9ef71c3dd77.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c0934825-8918-573f-a4f8-d9ef71c3dd77.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTileMeshBlendByBitmap · Generate Gradient Mesh Skin from Bitmap

> [rsMenu](./rsMenu) → **Facade** → Generate Gradient Mesh Skin from Bitmap

[← Back to command index](/en/commands/)

**Function**: Turn a bitmap into variations in panel geometry. A diagonal stripe texture can drive alternating depths across a ribbed facade.

**Run**: Enter `rsTileMeshBlendByBitmap` in the Rhino command line (opens a settings window).

## Panel guide

The target mesh supplies the grid and a textured reference supplies brightness. Align the two before sampling. Pick one unit twice to repeat it. Distinct units reveal the blend controls.

<ClientShot command file="rsTileMeshBlendByBitmap-en.png" alt="rsTileMeshBlendByBitmap · Generate Gradient Mesh Skin from Bitmap" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick the target mesh and a closed triangular or quadrilateral polyline around the prototype.
2. Pick A and B. Reshape a copy of A to make B while retaining matching mesh or SubD control topology.
3. Pick a mesh or Brep carrying a color texture as the reference. White favors A and black favors B. Invert gray to swap them.
4. Check sampling and orientation at a few corners. Choose grouping and click Apply.

## Example output

![A diagonal grayscale wave drives 40 ribbed units on an 8 × 5 grid. Zoom in to compare adjacent ribs.](../../assets/rsTileMeshBlendByBitmap/result.png)
*A diagonal grayscale wave drives 40 ribbed units on an 8 × 5 grid. Zoom in to compare adjacent ribs.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Sampling | Sampling | Option | Flowed A vertices | Vertices / Face center | Face center uses one value across each cell. |
| Orientation | Orientation | Option | Original | Original, 90°, 180°, 270° | Rotate the unit. Try unifying mesh UV if only some cells are misaligned. |
| Joining | Joining | Option | Separate | Join meshes / Merge by face index | Choose one. Merge matching face indices to assign materials to corresponding parts. |
| Hide target | Hide target | Option | Off | On / Off | Hide the base if it obscures the preview. |

**Output**: Creates ordinary geometry. Keep the inputs to rerun after changing the texture.

**Notes**: The reference needs a readable texture and valid texture coordinates. A layer color alone is insufficient. For vertex colors use [rsTileMeshBlendByColor](./rsTileMeshBlendByColor).

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116754609083797&bvid=BV1SqjN6gEDP&cid=39142819268&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="rsTileMeshBlendByBitmap Tutorial video on generating gradient epidermis according to texture"></iframe>
*rsTileMeshBlendByBitmap Tutorial video on generating gradient epidermis according to texture*
