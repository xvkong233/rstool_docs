# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCreateDynamicComponentSamples: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e36888f9-ea67-52c9-b26e-e2ffd532e781.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e36888f9-ea67-52c9-b26e-e2ffd532e781.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCreateDynamicComponentSamples · Create Dynamic Component Samples

> [rsMenu](./rsMenu) → **2.0 & Toolbars** → Create Dynamic Component Samples

[← Back to command index](/en/commands/)

**Function**: Place 12 editable examples. Change a door width, drawer count or stair height and see how related parts respond.

**Run**: Enter `rsCreateDynamicComponentSamples` in the Rhino command line (opens a settings window).

## Panel guide

The screenshot shows the double-door options after creation. Try a 45° opening angle.

<ClientShot command file="rsCreateDynamicComponentSamples-en.png" alt="rsCreateDynamicComponentSamples · Create Dynamic Component Samples" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Start with a blank file and set the construction plane. Pick a base point, or press Enter for the current CPlane origin.
2. The four rows cover 2D furniture, 2D arrays, 3D furniture and linked parameters. Start with the selected double door.
3. Switch examples in the [component panel](./rsDynamicComponent), change instance values and inspect formulas in the editor.

**Output**: Create 12 example components to explore instance parameters and relationships in their templates.

**Notes**: This command combines the former sample categories. Undo immediately after creation to remove the full set.
