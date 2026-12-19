# <span class="rstool-command-icon rstool-command-icon--heading" title="rsQuickMeasure: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/62dfcaf0-98a3-543f-9286-2427df054f86.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/62dfcaf0-98a3-543f-9286-2427df054f86.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsQuickMeasure · Quick Measure

> [rsMenu](./rsMenu) → **Drafting** → Quick Measure

[← Back to command index](/en/commands/)

**Function**: Check a ramp’s length and rise or compare room areas. Read results directly in the model and clear them after the review.

**Run**: Enter `rsQuickMeasure` in the Rhino command line (opens a settings window).

## Panel guide

Choose a measurement and pick points or objects. Esc or right-click cancels the current measurement and leaves the panel open.

<ClientShot command file="rsQuickMeasure-en.png" alt="rsQuickMeasure · Quick Measure" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run and choose the measurement, output units, decimal places, and reference basis.
2. Pick points for point-based modes or select geometry for object-based modes; curve length also accepts sub-object edges.
3. Inspect the generated text dots and guides, switch modes to continue, or use Clear Measurements to remove this tool’s output.

## Example output

![For the same slope the direct distance is 5, the horizontal run is 4 and the rise is 3.](../../assets/rsQuickMeasure/example.svg)
*For the same slope the direct distance is 5, the horizontal run is 4 and the rise is 3.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

### Measurement modes

Point modes measure picked locations; object modes inspect existing geometry. Volume requires closed solids, planar area needs suitable planar geometry, and circle parameters require recognizable circles.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Measurement | mode | list | Distance | Coordinates, distance, horizontal distance, height difference, angle, slope; curve length, planar area, surface area, volume, bounding-box dimensions, edge lengths, circle parameters | Choose the mode before picking points or geometry. Unsupported geometry is reported. |

### Display and orientation

Results use text dots and guides for quick checks, not automatically associative construction dimensions.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Output units | unit | list | Document units | Document / mm / cm / m / in / ft | Changes reported units without scaling the model. |
| Decimal places | digits | int | 3 | 0–8 | Controls displayed precision, not geometry precision. |
| Reference basis | basis | list | World XYZ | World XYZ / Current CPlane | Affects coordinates, horizontal distance, height difference, and direction-dependent measurements. |

**Output**: Use a floating panel for point and object measurements and place results directly in the model.

**Notes**: Clear Measurements removes only this tool’s tagged text dots and guides, not every annotation in the file. More than 200 output objects triggers confirmation. Remeasure after editing source geometry; old labels should not be treated as live values.

Check the result units, especially when reading distances in meters in a millimeter model.
