# <span class="rstool-command-icon rstool-command-icon--heading" title="rsClothFluttering: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7a3a22da-2d90-5d9c-912e-b0875d1f43d3.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7a3a22da-2d90-5d9c-912e-b0875d1f43d3.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsClothFluttering · Cloth Wind Simulation

> [rsMenu](./rsMenu) → **Physical** → Cloth Wind Simulation

[← Back to command index](/en/commands/)

**Function**: Add wind to a flag, curtain or fabric shade. Compare folds with different anchor locations and keep a mesh of a chosen moment.

**Run**: Enter `rsClothFluttering` in the Rhino command line (opens a settings window).

## Panel guide

Work down from inputs through forces and contact to playback and Bake. Wind strength is a simulation load, not measured wind speed.

<ClientShot command file="rsClothFluttering-en.png" alt="rsClothFluttering · Cloth Wind Simulation" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select cloth meshes and anchors. Pick optional colliders and start with cloth outside them.
2. Pick a wind direction. Start with low strength, then add gusts. Inspect the gap near colliders.
3. Start the simulation and bake a frame. Changing mesh retention resets the run.

## Example output

![Solver example. Three anchors along the top hold the fabric as wind bends its lower and side edges.](../../assets/rsClothFluttering/result.png)
*Solver example. Three anchors along the top hold the fabric as wind bends its lower and side edges.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Wind direction | windX | double | 1 | -1 – 1 (automatic normalization) | Wind direction vector component |
| Wind direction Y | windY | double | 0 | -1 – 1 (automatic normalization) | Wind direction vector component |
| Wind direction Z | windZ | double | 0.2 | -1 – 1 (automatic normalization) | Wind direction vector component |
| wind force | windStrength | double | 4.0 | 0 – 10000 in increments of 0.5, 2 decimal places | Wind pressure and waft disturbance intensity |
| Gravity direction X | gravityX | double | 0 | -1 – 1 (automatic normalization) | Gravity direction vector component |
| Gravity direction Y | gravityY | double | 0 | -1 – 1 (automatic normalization) | Gravity direction vector component |
| Gravity direction Z | gravityZ | double | -1 | -1 – 1 (automatic normalization) | The default -1 means falling in the negative direction of world Z |
| Gravity size | gravityStrength | double | 9.8 | 0 – 10000 in increments of 0.5, 2 decimal places | gravity acceleration |
| Elasticity | stiffness | double | 180.0 | 1 – 5000 in increments of 10, 1 decimal place | Edge spring constraint strength |
| Velocity retention | Velocity retention | Number | 0.940 | 0.80–0.999 | Values near 1 retain more momentum. |
| Collision thickness | collisionThickness | double | 0.03 | 0 – 100000 (in model units) | Minimum separation distance between multiple pieces of fabric |
| avoidance distance | collisionAvoidance | double | 0.09 | 0 – 100000 (in model units) | Enter this range and push gently in advance |
| Impact force | collisionStrength | double | 0.45 | 0 – 1 in increments of 0.05, 2 decimal places | Collision/avoidance push force |
| Collision span | Collision span | Number | 0 | 0–50 | 0 checks all pieces, 1 checks neighbours. |
| Substeps | Substeps | Number | 3 | 1–30 | Divides a fixed time interval to stabilize fast contact. |
| Mesh retention % | Mesh retention % | Number | 100 | 10–100 | Both preview and output use the simplified mesh. |
| Gust | Gust | Number | 0 | 0–1 | Varies the wind load. |
| Bend resistance | Bend resistance | Number | 0.1 | 0–1 | Resists folding. |
| Air resistance | Air resistance | Number | 6 | 0–30 | Damps motion. |
| Max stretch % | Max stretch % | Number | 5 | 0–50 | Limits local edge extension. |
| Contact gap | Contact gap | Number | 0.01 m | ≥ 0 | Converted to model units. Zero allows contact. |
| Friction | Friction | Number | 0.4 | 0–1 | Controls sliding against fixed objects. |

**Output**: Cloth mesh fluttering due to wind and gravity (orange transparent preview, can be Bake)

**Notes**: Supports multiple pieces of cloth colliding with each other; automatically hides the original mesh after starting the simulation.

If an anchor changes externally, the simulation pauses. Reselect the anchors or remove invalid ones before continuing.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116749827577150&bvid=BV16HJN6wEJt&cid=39121259158&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · Cloth Fluttering Demonstration Teaching (Bilibili)"></iframe>
*RsTool · Cloth Fluttering Demonstration Teaching (Bilibili)*
