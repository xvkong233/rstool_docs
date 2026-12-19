# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFpsGame: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/09c53ef8-2002-5b74-8a73-14c70941702c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/09c53ef8-2002-5b74-8a73-14c70941702c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFpsGame · FPS Reaction Test

> [rsMenu](./rsMenu) → **Fun** → FPS Reaction Test

[← Back to command index](/en/commands/)

**Function**: Run a timed reaction exercise. Use the mouse to look around and click the targets.

**Run**: Enter `rsFpsGame` in the Rhino command line (opens a settings window).

## Panel guide

Choose duration and sensitivity before starting. Press Esc, right-click or click Exit to finish early.

<ClientShot command file="rsFpsGame-en.png" alt="rsFpsGame · FPS Reaction Test" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Command line input rsFpsGame
2. Open the FPS game settings window
3. Set game duration and mouse sensitivity
4. Click Start Game to enter the test

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Game duration | Duration | integer | 30 | 10~120 (step 5) | Game duration in seconds, falls back to 30 if <5 |
| Mouse sensitivity | MouseSensitivity | double | 0.5 | 0.1~3.0 | Mouse sensitivity, too low (<0.05) falls back to 0.5 |

**Output**: Enter FPS response speed test mode (click on the target that appears in the viewport)

**Notes**: Running rsFpsGame again while the game is running will be rejected and you need to exit the current game first.

Press Esc in the game viewport to exit and resume normal viewport interaction.
