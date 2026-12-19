# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTesselateNurbs: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/a28e9b5a-5752-5480-898a-f87aa49515cc.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/a28e9b5a-5752-5480-898a-f87aa49515cc.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTesselateNurbs · Subdivide NURBS Skin

> [rsMenu](./rsMenu) → **Facade** → Subdivide NURBS Skin

[← Back to command index](/en/commands/)

**Function**: Divide a surface into panels for a facade. Set the layout first, then place frames, louvers or other prototypes on it.

**Run**: Enter `rsTesselateNurbs` in the Rhino command line (opens a settings window).

## Panel guide

Start with quads to identify U and V, then try diamonds or running bond. Partial cells at the edges affect the final count.

<ClientShot command file="rsTesselateNurbs-en.png" alt="rsTesselateNurbs · Subdivide NURBS Skin" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick a surface or polysurface as the base.
2. Choose a pattern and set U and V separately. Swap UV to exchange the directions.
3. Zoom in on seams and borders. Decide whether to hide the base and click Apply.

## Example output

![Diamond pattern with U set to 6 and V to 4. This surface produces 59 panels including boundary pieces. Colors distinguish panels.](../../assets/rsTesselateNurbs/result.png)
*Diamond pattern with U set to 6 and V to 4. This surface produces 59 panels including boundary pieces. Colors distinguish panels.*

![Quad preview](../../assets/rsTesselateNurbs/image1.png)
*Preview of a 10 × 10 rectangular layout.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Pattern | Pattern | Option | Quads | 12 patterns | Options include triangles, hexagons, herringbone and octagon-square. |
| U / V divisions | U / V divisions | Number | Initially 10 × 10 | 1–999 each | Equal parameter intervals can have different physical lengths. |

**Output**: Creates individual surface panels.

**Notes**: Use quad panels with [rsTileQuadNurbsBlend](./rsTileQuadNurbsBlend) or build corner-based meshes with [rsConvertToMeshPanel](./rsConvertToMeshPanel).
