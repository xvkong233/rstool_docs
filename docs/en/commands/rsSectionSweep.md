# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSectionSweep: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/49664d77-bc95-57a2-a800-21d845e4d018.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/49664d77-bc95-57a2-a800-21d845e4d018.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSectionSweep · Section Sweep

> [rsMenu](./rsMenu) → **Surface** → Section Sweep

[← Back to command index](/en/commands/)

**Function**: Sweep profiles along paths for coping, cornices or drainage channels. Control which side the section sits on and how it turns along the rail.

**Run**: Enter `rsSectionSweep` in the Rhino command line (opens a settings window).

## Panel guide

Compare Align to Surface with Roadlike Top. The former uses surface normals for orientation and the latter uses world Z.

<ClientShot command file="rsSectionSweep-en.png" alt="rsSectionSweep · Section Sweep" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Draw the profile in world XY. Pick the rails, section curves and the point on the section that should sit on the rail.
2. For a roof detail choose Align to Surface and select a reference face. For an upright channel try Roadlike Top.
3. Check bends and rotate or mirror the section if needed. You can edit the sources while the window is open. Create the sweep after checking the preview.

## Example output

![Computed example. A rising path and channel profile on the left produce the continuous Roadlike Top sweep on the right.](../../assets/rsSectionSweep/result.png)
*Computed example. A rising path and channel profile on the left produce the continuous Roadlike Top sweep on the right.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Sweep mode | Sweep mode | Option | Align to Surface | Free Form, Roadlike Top, Align to Surface | Free Form follows the rail. The other modes orient to world up or the reference surface. |
| Sample spacing | Sample spacing | Number | 0.5 m | 0.001–100000 m | Only used for surface alignment. Always enter metres. Increase spacing if a rail exceeds 100,000 intervals. |
| Rotation / mirror | Rotation / mirror | Option | 0°, mirror off | 0° / 90° / 180° / 270° | Rotation precedes mirroring. Check which way an asymmetric section opens. |

**Output**: Sweeps the selected sections along each rail, keeping the input curves.

**Notes**: If the whole profile sits off the rail, check the anchor. For local bends in surface alignment mode, try tighter sampling.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=114982666638055&bvid=BV1hJtAz5EVE&cid=31530746116&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool section sweep is here~Monorail has never been so easy"></iframe>
*RsTool section sweep is here~Monorail has never been so easy*
