# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPhysarum: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b4bd2ebc-f8e4-5352-9f89-71d57de04e29.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b4bd2ebc-f8e4-5352-9f89-71d57de04e29.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPhysarum · Physarum

> [rsMenu](./rsMenu) → **Physical** → Physarum

[← Back to command index](/en/commands/)

**Function**: Simulate slime mould trails. Guide branches with attractors or extract planar contours for network and pattern studies.

**Run**: Enter `rsPhysarum` in the Rhino command line (opens a settings window).

## Panel guide

Start with a 2D rectangle. Scroll for more parameters and distinguish emission sources from attractors.

<ClientShot command file="rsPhysarum-en.png" alt="rsPhysarum · Physarum" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose a 2D rectangle or 3D box, set the bounds and optionally add attractors and emission sources.
2. Start with a preset. Let the paths develop and check the estimate on the creation button.
3. 2D runs without emitters produce paths and contours. 3D runs or runs with emitters produce paths.

## Example output

![Two stages of a 2D solve. Contours at the same threshold reveal how shorter segments join.](../../assets/rsPhysarum/result.png)
*Two stages of a 2D solve. Contours at the same threshold reveal how shorter segments join.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Simulation mode | Mode | list | TwoD | TwoD / ThreeD | Two dimensions run on a rectangular plane, and three dimensions run within a box volume. |
| Number of particles | particleCount | integer | 40000 | 1000 – 100000 in increments of 1000 | Number of agent particles; static default LastParticleCount=40000 |
| sensor angle | sensorAngle | double | 30.0 | 0 – 180 (degrees) in increments of 1, 1 decimal place | The angle between the relative orientation of the sensor |
| Sensor distance | sensorDistance | double | 15.0 | 1.0 – 50.0, in increments of 1, 1 decimal place | Sensor-to-particle distance (grid units) |
| rotation angle | rotationAngle | double | 25.0 | 0 – 180 (degrees) in increments of 1, 1 decimal place | Adjust the angle for each step |
| Moving distance | moveDistance | double | 1.0 | 0.1 – 5.0 in 0.1 increments, 2 decimal places | Distance forward per step (grid unit) |
| Amount of deposition | depositAmount | double | 5.0 | 0.1 – 20.0 in 0.5 increments, 2 decimal places | The trajectory value deposited at the current position at each step |
| Attenuation coefficient | decay | double | 0.94 | 0.5 – 0.99 in 0.01 increments, 3 decimal places | The trajectory field attenuates at each step (1=no attenuation) |
| grid resolution | gridResolution | integer | 200 | 64 – 400 in increments of 16 | Number of 2D planar edges/3D X/Y edge elements |
| Z resolution | zResolution | integer | 48 | 16 – 96 in increments of 8 | Z resolution in 3D mode only (Volume O(res³)) |
| equal threshold | contourLevel | double | 0.35 | 0.0 – 1.0 in increments of 0.05, 2 decimal places | Contour threshold for 2D runs without emitters. |
| steps per frame | stepsPerFrame | integer | 2 | 1 – 20 | The number of solution steps advanced each time the interface is refreshed |
| attraction radius | attractorRadius | double | 8.0 | 0.0 – 50.0, in increments of 1, 1 decimal place | The grid radius of the attraction point injection trajectory |
| attraction strength | attractorStrength | double | 4.0 | 0.5 – 10.0 in 0.5 increments, 2 decimal places | Magnification relative to background trajectory peak (>1 attracts particle aggregation) |
| shuttle coefficient | teleportFactor | double | 0.2 | 0.0 – 1.0 in increments of 0.05, 2 decimal places | The trigger radius ratio of teleporting to other attraction points after reaching the attraction point; 0 = no shuttle |
| Track history points | pathHistoryPoints | integer | 1200 | 50 – 10000 in increments of 100 | Each represents the number of nearest trajectory points retained by the particle |
| Explore steps | explorationSteps | integer | 300 | 0 – 2000 in increments of 50 | The emitter mode starts with omnidirectional free diffusion steps, and then enables attraction and competition. |

**Output**: Simulate slime mold in a plane or volume and extract representative particle paths.

**Notes**: Run a few more steps for longer paths. Contours depend on the current field and threshold and can be empty.
