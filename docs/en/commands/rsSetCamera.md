# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSetCamera: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/88ffefbc-f685-5f5e-87b8-680d0ab2d03d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/88ffefbc-f685-5f5e-87b8-680d0ab2d03d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSetCamera · Set Camera

> [rsMenu](./rsMenu) → **View** → Set Camera

[← Back to command index](/en/commands/)

**Function**: Place the camera at eye level, choose a target and adjust framing. Two-point perspective keeps verticals upright in a street view.

**Run**: Enter `rsSetCamera` in the Rhino command line (opens a settings window).

## Panel guide

This example looks towards an entrance from 1.7 m. Increase the horizontal field of view to fit more in the frame without moving.

<ClientShot command file="rsSetCamera-en.png" alt="rsSetCamera · Set Camera" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick the supporting object, then the ground point on it.
2. Pick the target on the facade that should appear in the centre.
3. Adjust eye height, field of view and projection. Inspect the preview and apply.

## Example output

![A wider field of view on the right covers more of the scene from the same position.](../../assets/rsSetCamera/example.svg)
*A wider field of view on the right covers more of the scene from the same position.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Projection type | ProjectionMode | list | Perspective | Perspective/TwoPointPerspective (perspective/two-point perspective) | Switch via AddOption; remember last time (_lastProjectionMode) |
| Eye height | Eye height | Number | 1.70 m | ≥ 0 | Height above the ground point. |
| Horizontal field of view | Horizontal field of view | Number | From lens | Between 0 and 180 degrees | A larger angle covers a wider scene. |
| Heading and pitch | Heading and pitch | Option | From target | Adjustable | Pitch is linked to target height. |
| Roll | Roll | Option | From view | Perspective | Two-point perspective locks verticals. |

**Output**: Updates camera and projection in the active viewport.

**Notes**: For two-point perspective the target cannot lie directly above or below the camera.
