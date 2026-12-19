# <span class="rstool-command-icon rstool-command-icon--heading" title="rsHeightDot: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7393f54a-7635-5a9b-916f-9c5312992d74.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7393f54a-7635-5a9b-916f-9c5312992d74.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsHeightDot · Height Dot

> [rsMenu](./rsMenu) → **Drafting** → Height Dot

[← Back to command index](/en/commands/)

**Function**: Place height or coordinate dots on floors, steps or terrain. Set a reference plane to read levels relative to the ground floor.

**Run**: Enter `rsHeightDot` in the Rhino command line (opens a settings window).

## Panel guide

Check the status line for world coordinates or an active reference plane.

<ClientShot command file="rsHeightDot-en.png" alt="rsHeightDot · Height Dot" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose height or XYZ and set units and precision.
2. To use the ground floor as zero, set the working plane and enable the reference plane.
3. Pick successive points. Right-click, Space or Enter finishes. Esc stops picking and retains placed dots.

## Example output

![With the horizontal zero plane at 3 m, a point at 1.50 m now reads -1.50 m.](../../assets/rsHeightDot/example.svg)
*With the horizontal zero plane at 3 m, a point at 1.50 m now reads -1.50 m.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Annotation mode | Mode | list | Height (dimension height) | Height/Coordinates (mark height/mark XYZ coordinates) | HeightDotMode enumeration |
| unit | Unit | list | Document model unit | Millimeters/Centimeters/Meters/Feet/Inches | The default is doc.ModelUnitSystem normalization; optional mm/cm/m/ft/in |
| Decimal places | Digits | integer | 3 | 0 – 8 | NumericStepper integer, incremented by 1 |
| Use work plane | UseReferencePlane | toggle | false |  | Defined with a 3-point rectangle via the "Set Work Plane" button; determining coordinates/heights based on world coordinates or work plane |

**Output**: Dimension text dot (TextDot): height value or XYZ coordinates

**Notes**: Supports Chinese and English; local coordinates/signed heights are marked under the working plane; parameters are remembered for the last setting; the marking process can be closed at any time
