# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSunlightAnalysisByGrid: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b378f772-f294-583e-b2b1-37af72470454.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b378f772-f294-583e-b2b1-37af72470454.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSunlightAnalysisByGrid · Planar Sunlight Analysis

> [rsMenu](./rsMenu) → **Analysis** → Planar Sunlight Analysis

[← Back to command index](/en/commands/)

**Function**: Outline a courtyard to map hours of sunshine over a chosen period. Compare different building spacings.

**Run**: Enter `rsSunlightAnalysisByGrid` in the Rhino command line (opens a settings window).

## Panel guide

Choose obstacles and boundary before the time range. This example samples from 08:00 to 16:00 at 30-minute intervals.

<ClientShot command file="rsSunlightAnalysisByGrid-en.png" alt="rsSunlightAnalysisByGrid · Planar Sunlight Analysis" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick obstacles and a closed planar boundary in the panel. Review the suggested grid spacing.
2. Check date, location, hours and interval. Use a common legend range for comparisons.
3. Calculate a preview, inspect readings and area statistics, optionally show the solar path, then create the result.

## Example output

![rsSunlightAnalysisByGrid · Sunshine plane analysis shaded grid effect](../../assets/rsSunlightAnalysisByGrid/image1.png)
*Sunshine plane analysis: The colored grid displays the sunshine hours at each point (purple→yellow gradient + legend), and the Eto setting dialog box is on the right*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Grid size | Grid size | Number | Suggested | > 0 | Initially about one twentieth of the shorter bounding span. |
| Start hour | Start hour | Number | 8 | 0–23 | Uses the selected date. |
| End hour | End hour | Number | 16 | 0–24 | Use a later hour than the start. |
| Interval | Interval | Number | 30 | 1–120 min | Shorter intervals increase temporal resolution. |
| Output | Output | Option | Mesh | Text / Mesh | Text labels are thinned to the label limit. |
| Label limit | Label limit | Number | 300 | 1–1000 | Controls label density. |
| Smoothing | Smoothing | Option | Light | Off / Light / Strong | Only affects colour transitions. |
| Colours | Colours | Option | Reference | Palette list | Read hours from the legend. |
| Legend maximum | Legend maximum | Number | 0 | 0–24 h | Zero for automatic. |
| Area threshold | Area threshold | Number | 2 | 0–24 h | Area grouped by the selected duration. |

**Output**: Sunshine hours at each grid point (text label or vertex shaded grid + legend)

**Notes**: Recalculate after changing geometry, sun or sampling. The older interface in the example is for reference.
