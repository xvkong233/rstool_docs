# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTileQuadNurbsBlend: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/77e30eb1-caa6-5f83-ade1-aa6155d419aa.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/77e30eb1-caa6-5f83-ade1-aa6155d419aa.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTileQuadNurbsBlend · Generate NURBS Gradient Skin

> [rsMenu](./rsMenu) → **Facade** → Generate NURBS Gradient Skin

[← Back to command index](/en/commands/)

**Function**: Map a folded panel or louver onto a set of four-sided surfaces. Repeat one unit or blend two units by location.

**Run**: Enter `rsTileQuadNurbsBlend` in the Rhino command line (opens a settings window).

## Panel guide

Destination panels receive the units. The base surface defines the original placement. Align both prototypes to the same base.

<ClientShot command file="rsTileQuadNurbsBlend-en.png" alt="rsTileQuadNurbsBlend · Generate NURBS Gradient Skin" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Try a facade library example or select destination panels followed by the base surface.
2. Choose A twice to repeat it. For a gradient, choose a matching second prototype B and pick attractor curves.
3. Check orientation and mirroring in the preview. Add points on the graph to control how fast the shape changes.
4. Apply. Select the resulting object and open Properties or run [rsNurbsFacade](./rsNurbsFacade) for revisions.

## Example output

![A folded preset on 24 panels with one attractor and center sampling. Compare the fold angle from column to column.](../../assets/rsTileQuadNurbsBlend/result.png)
*A folded preset on 24 panels with one attractor and center sampling. Compare the fold angle from column to column.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Sampling | Sampling | Option | Flowed A samples | Flowed samples / Panel center | A center sample gives one weight per panel. |
| Direction / mirror | Direction / mirror | Option | Original / Off | Quarter turns, mirror U or V | Reverse Z for inside-out relief. |
| Hide panels / group by face index | Hide panels / group by face index | Option | Off / Off | On / Off | Hide the source panels or group matching face indices across units. |

**Output**: Creates a parametric facade by default. Clear the option for ordinary units.

**Notes**: Match unit types and structure by reshaping a copy. Canceling the preview leaves loaded library inputs in the document.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116084611026973&bvid=BV16aZCBYETP&cid=36119186485&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · NURBS Gradient Skin Generation (Tile Quad NURBS Blend) Demonstration Teaching (Bilibili)"></iframe>
*RsTool · NURBS Gradient Skin Generation (Tile Quad NURBS Blend) Demonstration Teaching (Bilibili)*
