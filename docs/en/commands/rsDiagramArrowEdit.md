# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDiagramArrowEdit: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7fd110c3-9ad9-585c-8b92-b1a38e812f01.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7fd110c3-9ad9-585c-8b92-b1a38e812f01.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDiagramArrowEdit · Edit Diagram Arrow

> [rsMenu](./rsMenu) → **Drafting** → Edit Diagram Arrow

[← Back to command index](/en/commands/)

**Function**: When an entrance moves, shift the existing route’s corner and adjust its weight, linetype and head position.

**Run**: Enter `rsDiagramArrowEdit` in the Rhino command line (opens a settings window).

## Panel guide

Pick an arrow created with rsDiagramArrow. The controls load its settings and the orange curve is its editable route.

<ClientShot command file="rsDiagramArrowEdit-en.png" alt="rsDiagramArrowEdit · Edit Diagram Arrow" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick a diagram arrow and adjust its style.
2. Pick a control point on the orange path, then its new location.
3. Confirm or press Enter to replace the arrow. Esc or Cancel discards the changes.

## Example output

![Example of a polyline and its resulting end arrow.](../../assets/rsDiagramArrowEdit/../rsDiagramArrow/example.svg)
*Example of a polyline and its resulting end arrow.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Width | Width | double | Taken from the selected object UserString (default 1.0) | 0.001 – 100000 | Window NumericStepper increment 0.1 |
| arrow size multiplier | ArrowScale | double | Taken from selected object UserString (default 3.0) | 0.01 – 100.0 | Window NumericStepper increment 0.5 |
| line type ratio | LineScale | double | Taken from the selected object UserString (default 1.0) | 0.01 – 100.0 | Window NumericStepper increment 0.1 |
| Arrow position | Location | list | Taken from the selected object UserString (default End) | None/Start/End/Both |  |
| path type | CurveType | list | Taken from the selected object UserString (default Polyline) | Polyline/Smooth |  |
| Arrow style | ArrowheadStyle | list | Taken from the selected object UserString (default Triangle) | Triangle/OpenV (triangle/open V) |  |
| linear | LineStyle | list | Taken from the selected object UserString (default Continue) | Continue/Dash/DashDot/Center (solid line/dashed line/dash line/center line) |  |
| Tapering | Taper | toggle | Taken from the selected object UserString (default false) |  | Only takes effect on smooth paths (Smooth) |

**Output**: Rebuilds the arrow along the edited path.

**Notes**: The arrow retains its layer and colour.
