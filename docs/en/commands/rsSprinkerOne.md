# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSprinkerOne: right-click the rsSprinkerMutiple button" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/94556e62-82ae-50be-9503-d32f6818add8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/94556e62-82ae-50be-9503-d32f6818add8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSprinkerOne · Sprinkler One

> [rsMenu](./rsMenu) → **Transform** → Sprinkler One

[← Back to command index](/en/commands/)

> Right-click the [rsSprinkerMutiple](./rsSprinkerMutiple) toolbar button to run this command. The two commands share the visible button icon.

**Function**: Scatter copies of a single tree or rock using a chosen insertion point.

**Run**: Enter `rsSprinkerOne` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsSprinkerOne/example.svg'
</script>

## Worked example

Pick the trunk base to keep roots near the receiving surface.

<ClientShot command :image-src="viewportImage" file="rsSprinkerOne-en.png" alt="rsSprinkerOne · Sprinkler One" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one source and pick its reference.
2. Pick the receiving surface, mesh or SubD. Set count, angle range and scale limits while selecting.
3. Confirm and check contact and size.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Angle range | AngleRange | double | 180 | >=0 | Upper limit of random rotation angle (degrees): actual rotation = PI*(angle/180)*rand |
| Dispersion quantity | Count | integer | 20 | >=1 | The number of random points generated on the target surface |
| Minimum zoom value | MinimumScale | double | 0.8 | >=0.01 | Random scaling lower limit |
| Maximum zoom value | MaximumScale | double | 1.2 | >=0.01 | Random scaling cap |

**Output**: Spread the selected individual objects onto the target surface/grid at random points, random rotations and random scales

**Notes**: The target surface will be converted into a mesh and points will be taken on it; each copy will be at a different random position.
