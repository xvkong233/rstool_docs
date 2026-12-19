# <span class="rstool-command-icon rstool-command-icon--heading" title="rsNurbsFacade: right-click the rsTileQuadNurbsBlend button" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/77e30eb1-caa6-5f83-ade1-aa6155d419aa.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/77e30eb1-caa6-5f83-ade1-aa6155d419aa.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsNurbsFacade · Edit Parametric Facade

> [rsMenu](./rsMenu) → **Facade** → Edit Parametric Facade

[← Back to command index](/en/commands/)

::: info Version 2.0

Supports persistent editing of parametric objects in their Properties page. Use the dedicated conversion or explode entry described on the page when ordinary geometry is needed.

[View the 2.0 command changes](/en/commands/v2)

:::

> Right-click the [rsTileQuadNurbsBlend](./rsTileQuadNurbsBlend) toolbar button to run this command. The two commands share the visible button icon.

**Function**: Revise a parametric facade, from rotating the entire pattern to replacing a few units around an entrance.

**Run**: Enter `rsNurbsFacade` in the Rhino command line (opens a settings window).

## Panel guide

This editor uses Chinese labels. Global inputs are at the top, the graph in the middle and local edits below. Counts depend on the selected facade.

<ClientShot command file="rsNurbsFacade-en.png" alt="rsNurbsFacade · Edit Parametric Facade" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select a parametric object created with [rsTileQuadNurbsBlend](./rsTileQuadNurbsBlend) and open the editor.
2. Replace A or B for global edits. Use local replacement for individual cells and local reset to return to the global rule.
3. To reshape inputs in the viewport, extract the internal inputs, edit them and update from those edited inputs.
4. Wait for the current preview, check for invalidated overrides and apply.

## Example output

![The same 24 panels with a convex prototype. The layout stays fixed while the relief responds to the attractor.](../../assets/rsNurbsFacade/result.png)
*The same 24 panels with a convex prototype. The layout stays fixed while the relief responds to the attractor.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Mode | Mode | Option | From object | Single / A-B blend | Blending requires B and attractors. |
| Mapping | Mapping | Option | From object | Graph / Pick curve | Return to the built-in graph for manual edits. |
| Orientation | Orientation | Option | From object | Rotate, mirror, reverse Z | Inspect ends, corners and openings. |

**Output**: Updates the stored inputs and geometry for further edits.

**Notes**: Use Bake in Properties for an ordinary copy with the source retained. Use [rsNurbsFacadeExplode](./rsNurbsFacadeExplode) to replace the parametric original.
