# <span class="rstool-command-icon rstool-command-icon--heading" title="rsEditProfile: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/40c2e794-3e17-59b4-9adb-f66c27dff672.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/40c2e794-3e17-59b4-9adb-f66c27dff672.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsEditProfile · Edit Elevation Profile

> [rsMenu](./rsMenu) → **Architecture** → Edit Elevation Profile

[← Back to command index](/en/commands/)

**Function**: Reshape a wall, curtain wall or window in the viewport. Draw a sloping wall top, arch a window or embed a curtain wall in a custom outline.

**Run**: Enter `rsEditProfile` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsEditProfile/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsEditProfile-en.png" alt="rsEditProfile · Edit Elevation Profile" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one 3D wall, curtain wall or window. Follow the options in the Rhino command line for that object.
2. For curved walls choose OnWall for the true arc length or Project for a projection along the chord.
3. Use Pick for a closed curve or Draw to sketch. To adapt an existing outline, use Unroll, edit and close the developed curve, then Pick it.
4. Use Arch for an arch. On a wall, Embed inserts a curtain wall. Set Style and FlipExterior, check the openings and confirm. Use Reset to restore the profile.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Profile reference | Profile reference | option |  | Along wall, orthographic | Use the arc length for an unrolled elevation or the chord for a projected front view. Horizontal dimensions can differ. |

**Output**: An updated parametric building object, or a curtain wall inserted in the selected wall opening.

**Notes**: The two drawing references coincide on straight walls. Change a rectangle to an arch or other closed shape while keeping compatible window settings. To create a new window from an outline, use the profile option in [rsWindow](/en/commands/rsWindow).
