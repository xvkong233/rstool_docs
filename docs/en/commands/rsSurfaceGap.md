# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSurfaceGap: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d5947d96-72ae-49a5-b431-917c19b3b84b.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d5947d96-72ae-49a5-b431-917c19b3b84b.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSurfaceGap · Surface Gap

> [rsMenu](./rsMenu) → **Surface** → Surface Gap

[← Back to command index](/en/commands/)

**Function**: Inset panel boundaries to leave room for joints. The input is the setback on each side of each selected panel.

**Run**: Enter `rsSurfaceGap` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsSurfaceGap/example.svg'
</script>

## Worked example

For a 10 mm joint between coplanar panels, select both and inset each by 5 mm. **Successful insets replace their inputs. Copy the panels first to retain the original sizes.**

<ClientShot command :image-src="viewportImage" file="rsSurfaceGap-en.png" alt="rsSurfaceGap · Surface Gap" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select individual single-face surfaces, including grouped ones. Separate joined panels into individual faces first.
2. Enter the one-sided inset in model units. Check both joints and the outside perimeter.
3. For unchanged panels, read the skip reason. Try a smaller distance on narrow strips or sharp corners.

## Example output

![Computed example. Fifteen adjoining faces inset on every side. The example uses wide gaps for visibility.](../../assets/rsSurfaceGap/result.png)
*Computed example. Fifteen adjoining faces inset on every side. The example uses wide gaps for visibility.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| One-sided inset | One-sided inset | Number | Enter a value | Above model tolerance | For a 5 mm inset enter 5 in millimetres or 0.005 in metres. |

**Output**: Replaces each successful surface with its inset interior and skips unverified results.

**Notes**: Outside edges also move inward. On angled panels the opening in space depends on the angle between faces.
