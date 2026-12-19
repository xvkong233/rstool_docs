# <span class="rstool-command-icon rstool-command-icon--heading" title="rsQuickNest: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7f63dca7-e630-5034-a0ee-c6922a8d4346.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7f63dca7-e630-5034-a0ee-c6922a8d4346.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsQuickNest · Quick Nest

> [rsMenu](./rsMenu) → **Drafting** → Quick Nest

[← Back to command index](/en/commands/)

**Function**: Test how flat parts fit on stock sheets, check the sheet count and clearances, then generate the layout.

**Run**: Enter `rsQuickNest` in the Rhino command line (opens a settings window).

## Panel guide

For a 2440 × 1220 mm sheet, check the model units, part spacing and rotation. Try the first layout with rotation off if grain direction matters.

<ClientShot command file="rsQuickNest-en.png" alt="rsQuickNest · Quick Nest" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Click Select objects and pick closed planar curves, flat parts or coplanar groups.
2. Set sheet size, part spacing and sort order. Set the angle step if rotation is allowed.
3. Click Update preview. Recalculate after changing any settings, then click Generate when the layout looks right.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Board width | Width | double | 2440 (mm converted to model units) | > 0 | Default 2440mm; scaled by document units |
| Board height | Height | double | 1220 (millimeters converted to model units) | > 0 | Default 1220mm; scaled by document units |
| Spacing between parts | Gap | double | 10 (millimeters converted to model units) | ≥ 0 | Default 10mm |
| Plate spacing | SheetGap | double | 100 (millimeters converted to model units) | ≥ 0 | Default 100mm |
| Number maximum height | LabelHeight | double | 50 (millimeters converted to model units) | > 0 | Default 50mm |
| Sort by | SortMode | list | Area | Area/X/Y/Z/PickOrder (area/X/Y/Z/select order) |  |
| Sort descending | SortDescending | toggle | true |  |  |
| Allow rotation | AllowRotate | toggle | true |  |  |
| Rotation step | Rotation step | Angle | 15° | 1–90° | Only applies when rotation is enabled. |
| Draw board borders | DrawSheet | toggle | true |  |  |

**Output**: Nesting results: part Brep/curve placed on plate, plate border curve, number label curve (layer rsQuickNest_Sheets / rsQuickNest_Labels)

**Notes**: Based on OpenNest (Clipper2); the input needs to be a closed planar curve/plane Brep/Surface/plane Mesh or coplanar group; the output is estimated utilization

Recalculate after changing sheet size or spacing. An outdated preview cannot be committed. Disabling rotation also disables the angle step.
