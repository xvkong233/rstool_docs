# <span class="rstool-command-icon rstool-command-icon--heading" title="rsShadow: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b75cb2ad-bac8-5839-8dad-0506e91b6621.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b75cb2ad-bac8-5839-8dad-0506e91b6621.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsShadow · Shadow Analysis

> [rsMenu](./rsMenu) → **Analysis** → Shadow Analysis

[← Back to command index](/en/commands/)

**Function**: Overlay shadows at successive times on world XY to see how a building’s shadow sweeps across a site.

**Run**: Enter `rsShadow` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsShadow/example.svg'
</script>

## Worked example

Schematic. Enable the Rhino sun and check location and date. A shadow overlay example follows below.

<ClientShot command :image-src="viewportImage" file="rsShadow-en.png" alt="rsShadow · Shadow Analysis" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Enable Sun in Rhino and check date, location and north.
2. Run the command and select Breps, meshes or SubDs.
3. Enter start and end hours in order. The tool samples every ten minutes.

## Example output

![rsShadow · Time-by-moment shadow projection curve stacking effect](../../assets/rsShadow/image1.png)
*Shadow analysis: stack of moment-by-moment shadow projection curves generated at 10-minute intervals*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| start hour | startHour | integer | 8 | 0 – 23 | Shadow analysis start time (local time) |
| end hour | endHour | integer | 17 | 0 – 23, and ≥ start hour | Shadow analysis end time |

**Output**: Shadow projection curve at each moment, and semi-transparent shadow filling surface

**Notes**: Use [rsSunlightAnalysisByGrid](./rsSunlightAnalysisByGrid) for cumulative sunshine hours over an area.
