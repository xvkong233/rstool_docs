# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCameraPath: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e8178925-a13a-5f2d-9bd2-845f810a94cb.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e8178925-a13a-5f2d-9bd2-845f810a94cb.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCameraPath · Camera Path Animation

> [rsMenu](./rsMenu) → **View** → Camera Path Animation

[← Back to command index](/en/commands/)

**Function**: Link a sequence of views into a walkthrough. Preview the motion, export a PNG sequence or generate camera paths in the model.

**Run**: Enter `rsCameraPath` in the Rhino command line (opens a settings window).

## Panel guide

Example clip with entrance, courtyard and lobby keyframes. Select frames to adjust their order.

<ClientShot command file="rsCameraPath-en.png" alt="rsCameraPath · Camera Path Animation" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Create a clip, frame the starting view and record it.
2. Record the next view. Restore a keyframe to check framing and update it if needed.
3. Set duration and export FPS, preview the clip and export frames. Save the model to retain clips.

## Example output

![Schematic walkthrough via viewpoints A, B and C.](../../assets/rsCameraPath/example.svg)
*Schematic walkthrough via viewpoints A, B and C.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Duration (seconds) | Duration | double | 5.0 | 0.5 – 600 | NumericStepper increment 0.5; CameraClip.Duration default 5.0 |
| loop | Loop | toggle | false |  |  |
| Export frame rate | ExportFps | integer | 30 | 1 – 120 | NumericStepper integer, incremented by 1 |

**Output**: Camera path curve and target path curve, key frame points; or export animation frame PNG sequence

**Notes**: For editing, import the exported PNGs as an ordered image sequence.
