# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPointDim: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/44a457f4-2ca0-5691-82ed-a0f48c043ea6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/44a457f4-2ca0-5691-82ed-a0f48c043ea6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPointDim · Point Dimension

> [rsMenu](./rsMenu) → **Drafting** → Point Dimension

[← Back to command index](/en/commands/)

**Function**: Pick successive grid intersections to dimension adjacent bays. Split a span to add a grid line or merge adjacent spans into an overall dimension.

**Run**: Enter `rsPointDim` in the Rhino command line (opens a settings window).

## Panel guide

Auto is selected here. Place the line above or below the points for a horizontal dimension, or beside them for a vertical one.

<ClientShot command file="rsPointDim-en.png" alt="rsPointDim · Point Dimension" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run rsPointDim to open the modeless Point Dimensions panel; running it again brings the existing panel to the front
2. Choose Auto, Horizontal, Vertical, or Aligned direction; the panel also displays the current Rhino dimension style
3. Click Point Dimension, then pick the first point, second point, and dimension-line position
4. Continue picking dimension points; an orange dynamic preview sorts them along the dimension direction and displays adjacent segments
5. Press Enter or right-click to finish, choose Undo to remove the previous point, or press Esc to cancel the entire operation
6. Alternatively, click Merge to combine contiguous dimensions or Split to divide an existing dimension at one or more internal points

## Example output

![Three grid points give adjacent spans of 400 and 860.](../../assets/rsPointDim/example.svg)
*Three grid points give adjacent spans of 400 and 860.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Direction | Direction | select | Aligned | Auto / Horizontal / Vertical / Aligned | Horizontal and Vertical use the active viewport CPlane X/Y axes. Auto chooses between them from the dimension-line placement. Aligned locks to the direction from the first point to the second. |
| Annotation style | Annotation style | Option | Current style | Document styles | Changing this list updates the current document style for new dimensions. |
| Point Dimension | PointDimension | button | — | Continuous point picking | Creates consecutive dimension segments sorted along the chosen direction and places them on the current layer. |
| Merge | Merge | button | — | At least two linear or aligned dimensions | Selected dimensions must share the same type, plane, direction, and dimension line, with end-to-end contiguous intervals and no gaps or overlaps. |
| Split | Split | button | — | One linear or aligned dimension | Pick one or more distinct internal split points to replace the original dimension with multiple contiguous segments. |

**Output**: Creates continuous linear or aligned dimensions using the current layer and dimension style, or merges and splits existing dimensions into new dimension objects.

**Notes**:

## Four direction modes

- **Auto**: Automatically chooses Horizontal or Vertical on the active CPlane according to where the dimension line is placed relative to the first two points.
- **Horizontal**: Measures along the active viewport CPlane X axis. Picked points are projected onto the CPlane.
- **Vertical**: Measures along the active viewport CPlane Y axis. Picked points are projected onto the CPlane.
- **Aligned**: Uses the spatial direction from the first point to the second as the locked axis. Later points become stations along that axis, making this mode suitable for diagonal or spatial continuous dimensions.

## Merge and split

- Merge accepts only editable, unlocked, non-reference linear or aligned dimensions. Linear and aligned types cannot be mixed. The result inherits the first dimension's object attributes and resets its text to the measured value.
- During Split, the source dimension is temporarily hidden and is shown again if the operation is canceled. Output segments inherit its attributes and also reset their text to measured values.
- Create, Merge, and Split are recorded in Rhino Undo. If writing fails, created or deleted objects are rolled back.

The panel is bound to the Rhino document from which it was opened. If another document is active or another Rhino command is running, finish that command and return to the original document first. The panel closes automatically with its document.
