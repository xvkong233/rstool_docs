# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSolarFocusRiskSimulation: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/8c7d956d-6c68-5937-8ab8-0733bed674d3.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/8c7d956d-6c68-5937-8ab8-0733bed674d3.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSolarFocusRiskSimulation · Glare and Solar Focus Analysis

> [rsMenu](./rsMenu) → **Analysis** → Glare and Solar Focus Analysis

[← Back to command index](/en/commands/)

**Function**: Locate reflected sunlight from a curved facade. Use the facade as reflector and a plaza or opposite wall as receiver.

**Run**: Enter `rsSolarFocusRiskSimulation` in the Rhino command line (opens a settings window).

## Panel guide

Select both mesh roles to open the settings. Check the sun data and choose a cumulative measure.

<ClientShot command file="rsSolarFocusRiskSimulation-en.png" alt="rsSolarFocusRiskSimulation · Glare and Solar Focus Analysis" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick one reflector mesh, then one or more receiver meshes. Mesh surfaces first.
2. Set the quantity, interval, altitude and clarity. Check date, location and time zone.
3. Generate a copy. Keep receivers and sun settings identical across facade options.

## Example output

![Schematic of a curved reflector and a straight receiver. Orange marks an illustrative concentration.](../../assets/rsSolarFocusRiskSimulation/example.svg)
*Schematic of a curved reflector and a straight receiver. Orange marks an illustrative concentration.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Output type | OutputMode | list | HeatDensity | HeatDensity / ReflectionTime | Cumulative heat density/glare (reflection) time |
| time step | StepMinutes | integer | 10 | 1 – 120 | Sun track sampling interval (minutes); static default _lastStepMinutes=10 |
| site altitude | SiteAltitudeMeters | double | 0 | -500 – 9000 (meters) in increments of 10 | Used for atmospheric attenuation calculations |
| atmospheric clarity | AtmosphericClearness | double | 1.0 | 0.5 – 1.5 in 0.05 increments | Default: Ordinary city 0.90 / Sunny countryside 1.05 / Plateau clear sky 1.20; customizable |
| smooth result | SmoothingIterations | list | Light | NoSmooth=0 / Light=1 / Medium=3 | Mesh Result Smoothing Strength |
| gradient color | ColorSchemeIndex | list | 5 | SunlightColorSchemes scheme list | Shared sunshine color scheme, default index 5 |

**Output**: Vertex shading mesh + legend reflecting spotlight heat risk or glare time

**Notes**: Depends on document Sun and date; tracks cumulative specular reflection results moment by moment.

By default, the command writes new colored meshes and preserves source geometry. To replace source objects on this run, select that option explicitly and check the affected scope before generating.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116673625529139&bvid=BV1FwVd64Err&cid=38766511757&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · Solar Focus Risk Simulation Demonstration Teaching (Bilibili)"></iframe>
*RsTool · Solar Focus Risk Simulation Demonstration Teaching (Bilibili)*
