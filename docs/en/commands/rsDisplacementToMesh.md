# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDisplacementToMesh: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/82db1732-2b62-5c3b-b478-7080b4bd6ede.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/82db1732-2b62-5c3b-b478-7080b4bd6ede.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDisplacementToMesh · Displacement to Mesh

> [rsMenu](./rsMenu) → **Mesh** → Displacement to Mesh

[← Back to command index](/en/commands/)

**Function**: Turn a grayscale texture into physical relief you can see in profile, such as raised wood grain.

**Run**: Enter `rsDisplacementToMesh` in the Rhino command line (opens a settings window).

## Panel guide

Use Basic for the map and relief height. Switch to Advanced to control refinement and resource usage.

<ClientShot command file="rsDisplacementToMesh-en.png" alt="rsDisplacementToMesh · Displacement to Mesh" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick a mesh, surface, polysurface or SubD. Detect its displacement or bump map, or select a height map manually.
2. Match the mapping channel and set the heights for black and white. Check orientation in Quick preview.
3. Reduce sampling distance gradually while checking detail and face count. Add thickness if needed and build the final mesh.

## Example output

![Grayscale input. The bands determine the relief.](../../assets/rsDisplacementToMesh/image1.png)
*Grayscale input. The bands determine the relief.*

![Preview in Rhino with the object highlighted in orange.](../../assets/rsDisplacementToMesh/image2.jpg)
*Preview in Rhino with the object highlighted in orange.*

![Inspect the resulting geometry at a grazing angle.](../../assets/rsDisplacementToMesh/image3.jpg)
*Inspect the resulting geometry at a grazing angle.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Channel | Channel | Number | 1 | 1–99 | Selects a set of texture coordinates. |
| Quality | Quality | Option | Standard | Quick, Standard, Fine, Custom | Closer samples usually mean denser meshes. |
| Thicken / hide / check intersections | Thicken / hide / check intersections | Option | Off / On / On | On / Off | Inspect tight corners after thickening. |
| Refinement / sensitivity | Refinement / sensitivity | Number | By preset | 0–8 / 0–1 | Adaptive mode focuses refinement on contrast. |
| Weld angle / smoothing passes | Weld angle / smoothing passes | Number | By preset | 0–180° / 0–100 | Excess smoothing flattens relief. |
| Face / memory limits | Face / memory limits | Number | By preset | 1000–50000000 / 64–32768 MB | Test a small patch first. |

**Output**: Adds a relief mesh and hides the original by default.

**Notes**: If the render doubles the relief, check whether the material still applies displacement. Check naked edges and intersections before printing.
