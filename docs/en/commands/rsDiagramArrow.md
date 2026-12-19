# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDiagramArrow: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3407a98e-495b-5060-bc88-2d02ebc3020c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3407a98e-495b-5060-bc88-2d02ebc3020c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDiagramArrow · Diagram Arrow

> [rsMenu](./rsMenu) → **Drafting** → Diagram Arrow

[← Back to command index](/en/commands/)

**Function**: Draw arrows with a defined width for circulation diagrams. Trace a new route or reuse an existing path to distinguish primary and secondary entrances.

**Run**: Enter `rsDiagramArrow` in the Rhino command line (opens a settings window).

## Panel guide

The triangular end head marks a one-way route. Choose both ends for two-way circulation.

<ClientShot command file="rsDiagramArrow-en.png" alt="rsDiagramArrow · Diagram Arrow" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Set the path type, head position and shaft width.
2. Pick points in sequence or use the curve picker for an existing open path.
3. Preview and press Enter or confirm. Use [rsDiagramArrowEdit](./rsDiagramArrowEdit) to revise the route later.

## Example output

![rsDiagramArrow drawing window and Rhino view real-time preview](../../assets/rsDiagramArrow/image1.png)
*Draw window (Eto Modeless Form) parameter panel + open V-shaped smooth path arrow for live preview in Rhino view (End Position / Width 1.000 / Arrow Size 3.00 / Taper ✓)*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Width | Width | double | 1.0 (converted according to document unit meter) | 0.001 – 100000 | Window NumericStepper increment 0.1; default is converted according to model unit meter (unitValue), remember the last value |
| arrow size multiplier | ArrowScale | double | 3.0 | 0.01 – 100.0 | Window NumericStepper increment 0.5 |
| line type ratio | LineScale | double | 1.0 | 0.01 – 100.0 | Window NumericStepper increment 0.1; scale in model units |
| Arrow position | Location | list | End | None/Start/End/Both |  |
| path type | CurveType | list | Polyline | Polyline/Smooth |  |
| Arrow style | ArrowheadStyle | list | Triangle | Triangle/OpenV (triangle/open V) |  |
| linear | LineStyle | list | Continue (solid line) | Continue/Dash/DashDot/Center (solid line/dashed line/dash line/center line) |  |
| Tapering | Taper | toggle | false |  | Only takes effect on smooth paths (Smooth) |

**Output**: Creates grouped shaft and head geometry.

**Notes**: Use [rsDiagramArrowMatch](./rsDiagramArrowMatch) to transfer this style to other arrows.
