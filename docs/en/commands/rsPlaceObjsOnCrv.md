# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPlaceObjsOnCrv: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/4b0dcc96-9f97-5760-8a18-d936b47e6106.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/4b0dcc96-9f97-5760-8a18-d936b47e6106.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPlaceObjsOnCrv · Place Objects On Curve

> [rsMenu](./rsMenu) → **Transform** → Place Objects On Curve

[← Back to command index](/en/commands/)

**Function**: Place lamps or benches along a curved path. Existing point objects control placement and the curve guides orientation.

**Run**: Enter `rsPlaceObjsOnCrv` in the Rhino command line (opens a settings window).

## Panel guide

Create target points in Rhino first. Add a reference surface for sloping ground.

<ClientShot command file="rsPlaceObjsOnCrv-en.png" alt="rsPlaceObjsOnCrv · Place Objects On Curve" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick sources and target curves, then select existing point objects.
2. Keep bottom centre or pick a base point. Add an optional reference surface.
3. Review rotation and preview, then generate.

## Example output

![Schematic of objects along a bend. Orange indicates their orientations.](../../assets/rsPlaceObjsOnCrv/example.svg)
*Schematic of objects along a bend. Orange indicates their orientations.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Output**: Place/align the selected object to the curve based on the geometric relationship between the reference point and the target curve (and optional reference surface)

**Notes**: Check the base point, curve direction and reference normals if the preview is unexpected.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=114750738471373&bvid=BV1NYKZzBEi1&cid=30714561625&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool places the model according to the curve with one click"></iframe>
*RsTool places the model according to the curve with one click*
