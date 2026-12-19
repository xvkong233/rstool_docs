# <span class="rstool-command-icon rstool-command-icon--heading" title="rsIndoorWindAnalysis: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/526bbfd0-c510-52e0-a704-467a4fb097a3.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/526bbfd0-c510-52e0-a704-467a4fb097a3.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsIndoorWindAnalysis · Indoor Wind Environment Analysis

> [rsMenu](./rsMenu) → **Analysis** → Indoor Wind Environment Analysis

[← Back to command index](/en/commands/)

**Function**: Trace incoming air through windows and adjoining rooms. Compare room velocity slices and direct outdoor air changes.

**Run**: Enter `rsIndoorWindAnalysis` in the Rhino command line (opens a settings window).

## Panel guide

This Chinese panel comes from a plug-in UI test. Model room air as solids and openings as faces.

<ClientShot command file="rsIndoorWindAnalysis-en.png" alt="rsIndoorWindAnalysis · Indoor Wind Environment Analysis" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select closed volumes enclosing room air. Place exterior openings on the room’s exterior boundary and transfer openings on the shared boundary between two rooms. Pick furniture or closed obstacles as needed.
2. Choose Check inputs and address any room or opening issues. Set wind direction, reference speed, voxel target and output spacing.
3. Choose Run analysis. Review the indoor velocity slice, opening flows and resolved area. Use Show slice in front of model when walls obscure the preview.
4. Choose Bake to retain the velocity slice in the document. Use Run example to try the workflow with a sample model.

## Example output

![Input schematic. Orange marks exterior openings and blue a connecting opening. Arrows illustrate a possible route.](../../assets/rsIndoorWindAnalysis/example.svg)
*Input schematic. Orange marks exterior openings and blue a connecting opening. Arrows illustrate a possible route.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Wind direction | Wind direction | Angle | 0° | −360° to 360° | The direction the wind travels. At 0° it travels east, and at 90° it travels north. |
| Reference speed | Reference speed | Speed | 3 m/s | 0.01–100 m/s | Sets the incoming flow condition. |
| Target voxel | Target voxel | Length | 0.25 m | 0.02–10 m | Controls the solver grid resolution. Check the actual size in the result. |
| Output spacing | Output spacing | Length | 0.25 m | 0.02–10 m | Controls sampling for the displayed velocity field. |

**Output**: The panel reports room speeds, inflow and outflow by opening, direct outdoor air changes per hour, flow balance and opening coverage. Bake adds the current velocity slice as a Rhino mesh.

**Notes**: Direct outdoor ACH uses inflow through exterior openings and room air volume. Inter-room flow is reported separately. If an opening is under-resolved, check its geometry and the actual voxel size before interpreting the result. Restore my inputs recalls the prior selection. Rhino Undo can remove generated example geometry. For outdoor airflow, see [rsWindAnalysis](/en/commands/rsWindAnalysis).
