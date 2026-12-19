# <span class="rstool-command-icon rstool-command-icon--heading" title="rsImageToCurve: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0b6eff7c-3113-5a27-bcd1-50d4c039566c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0b6eff7c-3113-5a27-bcd1-50d4c039566c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsImageToCurve · Image To Curve

> [rsMenu](./rsMenu) → **Curve** → Image To Curve

[← Back to command index](/en/commands/)

**Function**: Trace images into editable Rhino curves. Turn an architectural photograph into linework, isolate one object or trace a black-and-white logo.

**Run**: Enter `rsImageToCurve` in the Rhino command line (opens a settings window).

## Panel guide

Choose an image and mode at the top left. The controls change with the mode. Look in the Rhino viewport for the yellow preview. Switch between four common setups below.

<ClientShot command file="rsImageToCurve-en.png" alt="rsImageToCurve · Image To Curve" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose an image and tracing mode. Set the width the artwork should have in your model.
2. Start with the main outline. Adjust the threshold first, then filter speckles, texture or short fragments where available.
3. For one object, use Selected regions and leave some background inside the box. Add green points to keep separate parts and red points to exclude the background.
4. Inspect the preview, click Generate and pick an insertion point. Review the curves on the layer for that mode.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Target width | Target width | Number | 100 | 0.001–1,000,000 | Width of the entire image in model units. |
| Threshold | Threshold | Number | Varies by mode | 0–100% | Lineart starts at 30% and TEED at 65%. Higher thresholds keep fewer lines in these modes. |
| Speckles | Speckles | Number | 6 | 0–100 | Check small holes as you remove speckles. |
| Smooth corners | Smooth corners | Number | 0 | 0–1.34 | Use less smoothing for sharp corners. |
| Optimise | Optimise | Number | 0.05 | 0–1 | Check fine details after increasing simplification. |
| Texture suppression | Texture suppression | Number | 1.8 | 0–4 | Reduce surface detail when tracing photos. |
| Minimum length / bridge gaps | Minimum length / bridge gaps | Number | 4 / 2 in Lineart and TEED | 0–200 / 0–8 | Filter short lines first. Bridge gaps gradually and inspect corners. |
| Lineart resolution | Lineart resolution | Number | 768 px | 256–1024 px | Increase resolution after checking the main outline. |
| Invert / include border | Invert / include border | Option | Both off | Mode-specific | Invert pale artwork on dark backgrounds. Check the frame for objects touching the border. |

**Output**: Creates editable curves. Lineart and TEED can also export the raw prediction as a PNG, unaffected by the curve threshold.

**Notes**:

### Choosing among seven modes

- **Full image.** Use Lineart for an overall drawing or TEED to retain more structural edges. Both run locally.
- **Façades and colour blocks.** Structure edges suppresses texture before tracing continuous lines. Color edges finds boundaries between colours. Raising either threshold keeps stronger edges.
- **Single object.** Selected regions uses colour and edges. A box alone keeps the largest connected region. Sensitivity sets colour tolerance.
- **Monochrome logos.** Try Threshold mask or VTracer contours. The threshold sets the foreground brightness cutoff.
