# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSunlightAnalysisByMesh: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/6f50ed7e-dd21-5b5c-952a-7883648aaa60.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/6f50ed7e-dd21-5b5c-952a-7883648aaa60.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSunlightAnalysisByMesh · 3D Mesh Sunlight Analysis

> [rsMenu](./rsMenu) → **Analysis** → 3D Mesh Sunlight Analysis

[← Back to command index](/en/commands/)

**Function**: Map sunshine hours directly onto a facade, pitched roof or free-form skin using its existing mesh.

**Run**: Enter `rsSunlightAnalysisByMesh` in the Rhino command line (opens a settings window).

## Panel guide

Pick analysis meshes before obstacles. If samples are too sparse, refine and reselect the mesh.

<ClientShot command file="rsSunlightAnalysisByMesh-en.png" alt="rsSunlightAnalysisByMesh · 3D Mesh Sunlight Analysis" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one or more test meshes. Pick optional obstacles or press Enter at the obstacle prompt to clear them.
2. Check date, location, hours and interval. Use a common legend range for comparisons.
3. Calculate a preview, inspect readings and area statistics, optionally show the solar path, then create the result.

## Example output

![rsSunlightAnalysisByMesh · Three-dimensional mesh sunshine analysis vertex color effect](../../assets/rsSunlightAnalysisByMesh/image1.png)
*Three-dimensional mesh sunshine analysis: The analysis mesh writes the vertex color (purple→pink→yellow gradient) according to the sunshine hours. The Eto setting dialog box on the right*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Start hour | Start hour | Number | 8 | 0–23 | Uses the selected date. |
| End hour | End hour | Number | 16 | 0–24 | Use a later hour than the start. |
| Interval | Interval | Number | 30 | 1–120 min | Shorter intervals increase temporal resolution. |
| Sampling | Sampling | Option | Vertices | Vertices / Triangle centres | Triangle-centre mode disables vertex smoothing. |
| Smoothing | Smoothing | Option | Light | Off / Light / Strong | Only affects colour transitions. |
| Colours | Colours | Option | Reference | Palette list | Read hours from the legend. |
| Legend maximum | Legend maximum | Number | 0 | 0–24 h | Zero for automatic. |
| Area threshold | Area threshold | Number | 2 | 0–24 h | Area grouped by the selected duration. |

**Output**: Vertex color and analysis mesh with daylight hours + legend

**Notes**: Recalculate after changing geometry, sun or sampling. The older interface in the example is for reference.
