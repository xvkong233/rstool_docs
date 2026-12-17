# <span class="rstool-command-icon rstool-command-icon--heading" title="rsImageToCurve: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0b6eff7c-3113-5a27-bcd1-50d4c039566c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0b6eff7c-3113-5a27-bcd1-50d4c039566c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsImageToCurve · Convert image to curve

> Module: Geometry / Curves

[← Back to command index](/en/commands/)

**Function**: Trace an image into editable curves, from a complete architectural drawing to the outline of one selected region.

**Run**: Enter `rsImageToCurve` in the Rhino command line (opens a settings window).

**Workflow**:

1. Choose an image. Try Threshold mask or VTracer for monochrome artwork, Structure edges for a facade photo, or Selected regions for one object.
2. When selecting regions, leave some background in the box. Green points include and red points exclude. Use local Lineart or TEED for a full drawing.
3. Check the yellow preview and adjust the threshold, speckles and target width. Click Generate and pick the insertion point to write curves to the mode’s layer.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Trace mode | Trace mode | option |  | Threshold mask / Color edges / VTracer / Structure edges / Selected regions / Lineart / TEED | The available controls depend on the selected mode. |
| Threshold | Threshold | option |  |  | Controls edge strength for structure or color edges, color tolerance for regions, and the brightness cutoff for threshold and VTracer. |
| Noise filter | Speckles | double | 2 | 0-100 | Filter small area noise (0-100). The larger the value, the more fine areas will be ignored. |
| Smooth corners | SmoothCorners | double | 1.0 | 0.00-1.34 | Corner smoothing strength, the larger the value, the smoother the corner. |
| Optimize | Optimize | double | 0.20 | 0.00-1.00 | The degree of curve simplification. The larger the value, the fewer control points. |
| reverse color | Invert | toggle | false |  | Invert foreground/background selection |
| Contains edges | IncludeBorder | toggle | true |  | Whether to retain contours that adhere to the edges of the image |
| target width | TargetWidth | double | 100.0 | 0.001-1000000.0 | Target width of generated curves in Rhino (model units) |
| Texture suppression | Texture suppression | option |  |  | Suppress material textures in Structure edges or Selected regions. |
| Min length and gap | Min length and gap | option |  |  | Reduce short fragments and bridge gaps. Excessive filtering can lose details such as window frames. |
| Lineart resolution | Lineart resolution | option |  | 256–1024 px | Sets the longest inference side while preserving the aspect ratio. |

**Notes**: Lineart and TEED can export the raw drawing as PNG. Raising the curve threshold reduces extracted lines and leaves the PNG unchanged. If saving fails, keep the outlines and use Save As.
