# <span class="rstool-command-icon rstool-command-icon--heading" title="rsStructuralAnalysis: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0e7bdf3c-576c-58dc-bd2c-ab16050966c6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0e7bdf3c-576c-58dc-bd2c-ab16050966c6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsStructuralAnalysis · Structural Analysis

> [rsMenu](./rsMenu) → **Analysis** → Structural Analysis

[← Back to command index](/en/commands/)

**Function**: Support a framework of lines and polylines, apply nodal forces and review deflection, tension and compression.

**Run**: Enter `rsStructuralAnalysis` in the Rhino command line (opens a settings window).

## Panel guide

Negative Fz in the panel means a downward load. Check units before adding loads.

<ClientShot command file="rsStructuralAnalysis-en.png" alt="rsStructuralAnalysis · Structural Analysis" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select lines or polylines, then pick point objects or click support nodes.
2. Set stiffness, area and force components. Add loads at nodes.
3. Run the analysis and compare deformation, axial force and support reactions before generating.

## Example output

![Schematic. A downward load acts at the top node. The exaggerated orange shape is not a displacement measurement.](../../assets/rsStructuralAnalysis/example.svg)
*Schematic. A downward load acts at the top node. The exaggerated orange shape is not a displacement measurement.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| elastic modulus | ElasticModulus | double | 200 | 1 – 1000 (GPa) in increments of 1 to 1 decimal place | Material stiffness |
| Cross-sectional area | Area | double | 1000 | 1 – 1000000 (mm²) in increments of 50, 0 decimal places | Rod cross-sectional area |
| X direction force | Fx | double | 0 | -1000000 – 1000000 (kN), 2 decimal places | Node load X component |
| Y direction force | Fy | double | 0 | -1000000 – 1000000 (kN), 2 decimal places | Node load Y component |
| Z direction force | Fz | double | -10 | -1000000 – 1000000 (kN), 2 decimal places | Nodal load Z component (default down -10) |
| Deformation amplification factor | DeformationScale | double | 50 | 1 – 100000 in increments of 10, 0 decimal places | Result distortion display magnification |
| Result display mode | ResultMode | list | Original | Original / DeformedShape / Deformation+AxialForce / AxialForce / Reaction | Original shape / Deformed shape / Deformation + axial force / Axial force only / Support reaction force |
| Ribbon scheme | ColorScheme | list |  | StructuralColorSchemes | List of color schemes provided by StructuralColorSchemes |

**Output**: Structural analysis results (deformed shape/axial force/support reaction force) mesh and curve, can be Bake to the document

**Notes**: A linear elastic small deformation beam model is used; the results are presented as enlarged geometry and vertex color.

Use Stop to cancel the current solve and keep the inputs for another run. If a source member changed after analysis, recalculate before writing the new result to Rhino.
