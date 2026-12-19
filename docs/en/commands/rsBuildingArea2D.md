# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBuildingArea2D: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f416aa75-c218-5728-8db0-0abdaa1f1522.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f416aa75-c218-5728-8db0-0abdaa1f1522.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBuildingArea2D · Building Area

> [rsMenu](./rsMenu) → **Architecture** → Building Area

[← Back to command index](/en/commands/)

**Function**: Estimate area floor by floor from elevations and building geometry. Review the results before generating Rhino outlines, labels and tables or exporting a spreadsheet.

**Run**: Enter `rsBuildingArea2D` in the Rhino command line (opens a settings window).

## Panel guide

Start with an elevation group from [rsElevation2D](./rsElevation2D). Choose the inputs and calculation settings on the left and review the levels on the right. Try **Geometric estimate** first.

<ClientShot command file="rsBuildingArea2D-en.png" alt="rsBuildingArea2D · Building Area" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select the elevation group and verify the floor count and upper boundary. Then select the building bodies.
2. Select any subtractors separately. Choose a calculation mode and check hole deduction and gap repair.
3. Start the calculation. Review each level. If a floor is missing or looks wrong, check elevations, section heights and closed geometry.
4. Choose the output items and generate in Rhino or export XLSX.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Geometric estimate | Geometric estimate | Option |  |  | Use the floor outlines for a quick comparison. This mode omits FAR multipliers and FAR area. |
| Whole-floor FAR estimate | Whole-floor FAR estimate | Option |  |  | For regular floors, apply the selected city profile based on floor height. |
| Detailed | Detailed | Option |  | 1.20 m / 2.10 m | Compare sections at key heights to review clear-height bands, for example under sloping roofs. |
| Deduct interior holes | Deduct interior holes | Option |  | On / Off | Inspect the output outlines to verify voids such as atriums. |
| Max repair gap | Max repair gap | Length |  | Meters | Use gap repair for small breaks. Correct larger gaps in the model. |

**Output**: Optional outlines, area surfaces, labels and Rhino area table, or a separate XLSX file.

**Notes**: **These are geometric estimates for design review.** Verify figures independently before formal submissions or surveys.

If one floor looks too large, inspect its outline and check whether atrium openings are deducted. Review heights and repetition counts in [rsElevation2D](./rsElevation2D).
