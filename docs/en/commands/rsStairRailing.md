# <span class="rstool-command-icon rstool-command-icon--heading" title="rsStairRailing: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/83bc5c14-49cd-50a3-9016-10832cd75405.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/83bc5c14-49cd-50a3-9016-10832cd75405.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsStairRailing · Attach Stair Railing

> [rsMenu](./rsMenu) → **Architecture** → Attach Stair Railing

[← Back to command index](/en/commands/)

**Function**: Add independently editable railings that follow changes to a parametric 3D stair.

**Run**: Enter `rsStairRailing` in the Rhino command line (opens a settings window).

## Panel guide

Select a 3D parametric stair and choose left, right or both. **Creating a separate rail turns off both built-in rails.** Choose Both if you need a rail on each side.

<ClientShot command file="rsStairRailing-en.png" alt="rsStairRailing · Attach Stair Railing" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select a parametric 3D stair.
2. Choose the left side, right side or both, then set railing style, dimensions and components.
3. Choose Generate. Select each resulting railing to continue editing it in Properties.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Side | Side | Option | Both | Left, right, both | With one side selected, the other side loses its built-in rail. |
| Style and dimensions | Style and dimensions | option |  |  | Choose a railing style, then adjust the height and members to suit the stair. |

**Output**: Creates separate associated railings and turns off the built-in rails on both sides of the stair.

**Notes**: Select the new rail separately to edit it. For a plain Brep stair, use [rsRailing](./rsRailing) on a custom path.
