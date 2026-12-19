# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCurtainPlus: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d22d423c-fd3b-52db-afde-8d523b8c674d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d22d423c-fd3b-52db-afde-8d523b8c674d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCurtainPlus · Curtain Plus

> [rsMenu](./rsMenu) → **Architecture** → Curtain Plus

[← Back to command index](/en/commands/)

**Function**: Build curtain wall components from existing faces and division curves, including folded polysurfaces. Use rsCurtain to draw along a path instead.

**Run**: Enter `rsCurtainPlus` in the Rhino command line (opens a settings window).

## Panel guide

Start in Simple mode with the existing folded surface and division lines. Switch to Detailed for different primary and secondary sections.

<ClientShot command file="rsCurtainPlus-en.png" alt="rsCurtainPlus · Curtain Plus" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick one or more open base surfaces, then select primary lines lying on the faces.
2. Simple mode shares width and depth. Switch to Detailed for secondary members and pick their lines.
3. Enable the outer border where needed. Detailed mode provides separate frame, mullion and cap sizes.
4. Check the preview and confirm. Off-surface segments are skipped, so check the guides if a division is missing.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Mode | Mode | Option | Simple | Simple / Detailed | Detailed gives each level independent section settings. |
| Outer border | Outer border | Option | Off | On / off | Enable perimeter framing and adjust it separately in Detailed mode. |
| Width | Width | double | 40 mm | Positive, subject to model tolerance | Enter in model units. |
| Thickness | Depth | double | 300 mm | Positive, subject to model tolerance | Enter in model units. |
| Buckle cover width | CapW | double | 40 mm | Positive, subject to model tolerance | Edit caps in Detailed mode. Enter in model units. |
| Thick buckle cover | CapD | double | 40 mm | Positive, subject to model tolerance | Edit caps in Detailed mode. Enter in model units. |

**Output**: Generate curtain wall based on basic Brep and vertical lines (supports simple/fine mode and angled components)

**Notes**: G0 folding automatically generates corner components; in fine mode, the outer frame/level 1/level 2 each have independent width, thickness, buckle cover width, and buckle cover thickness.
