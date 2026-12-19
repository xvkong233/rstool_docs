# <span class="rstool-command-icon rstool-command-icon--heading" title="rsStairBySteps: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/4e7e5cd7-0486-5b50-ba2c-79bfb9335edf.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/4e7e5cd7-0486-5b50-ba2c-79bfb9335edf.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsStairBySteps · Stair By Steps

> [rsMenu](./rsMenu) → **Architecture** → Stair By Steps

[← Back to command index](/en/commands/)

**Function**: Split a horizontal footprint along drawn tread lines and follow a guide to build steps and side panels. Useful for uneven treads and irregular edges.

![Schematic diagram of parametric staircase generation](../../assets/rsStairBySteps/image1.png)
*The base surface defines the footprint and the lines locate each step. This older example shows the result. See the current panel below.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsStairBySteps` in the Rhino command line (opens a settings window).

## Panel guide

Start with a horizontal surface and a line across it at each tread division. Draw a guide from the foot to the head of the stair.

<ClientShot command file="rsStairBySteps-en.png" alt="rsStairBySteps · Stair By Steps" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick one horizontal surface with the required trims and holes.
2. Select 1 to 256 tread lines crossing the surface completely.
3. Pick an open guide in the same plane running through the entire footprint in the direction of ascent.
4. Set rise and other dimensions. Reverse the guide if needed, assign tread and rail materials and apply.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Floor-to-floor height | FloorHeight | double | 4 | 0.001~10000 | Step 0.1, unit: meters |
| Handrail height | HandrailHeight | double | 1.1 | 0.001~10000 | Step 0.1, unit: meters |
| Tread thickness | StepHeight | double | 0.15 | 0.001~10000 | Step 0.01, unit: meters |
| Bottom height | BottomHeight | double | 0.4 | 0~10000 | Step 0.01, unit: meters |
| Flip guide curve | FlipGuide | bool | false | true\|false | Flip step reference line direction |
| Group | Group | Setting | On | On / off | Move treads and side panels together. |
| Materials | Materials | Setting | Unassigned | Steps, rails / side panels | Assign the two groups independently. |

**Output**: Treads and rail side panels, optionally grouped.

**Notes**: If side detection fails, check the guide elevation and extend both ends past the footprint. For stairs controlled by rise and going, use [rsMultiFlightStairs](./rsMultiFlightStairs).
