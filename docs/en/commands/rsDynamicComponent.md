# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDynamicComponent: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/abde5546-eeca-5c8e-b95f-68a25ea6b9af.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/abde5546-eeca-5c8e-b95f-68a25ea6b9af.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDynamicComponent · Dynamic Component Panel

> [rsMenu](./rsMenu) → **Dynamic Components** → Dynamic Component Panel

[← Back to command index](/en/commands/)

**Function**: Use Component Options to resize or open a door. Use the editor to define how its handles follow the leaves.

**Run**: Enter `rsDynamicComponent` in the Rhino command line (opens a settings window).

## Panel guide

The two tabs show the built-in double-door teaching template. Compare changing an instance with editing the shared template. The panel is in Chinese.

<ClientShot command file="rsDynamicComponent-en.png" alt="rsDynamicComponent · Dynamic Component Panel" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select an instance or run [rsCreateDynamicComponentSamples](./rsCreateDynamicComponentSamples) in a blank file.
2. Change the overall width and press Enter. Check the calculated leaf width and try the door action.
3. To edit behavior, expand the left door leaf in the editor and inspect its handle’s parent and scale inheritance. Validate formulas before saving.

**Output**: Options affect selected instances. Saving a template updates instances sharing it in the document.

**Notes**: Batch-edit instances of one template. Save an independent template before changing the rules for just one door.
