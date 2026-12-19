# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDeleteLayer: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d414aa18-52b9-5abc-9e85-5282e23b1312.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d414aa18-52b9-5abc-9e85-5282e23b1312.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDeleteLayer · Delete Layer

> [rsMenu](./rsMenu) → **Layer** → Delete Layer

[← Back to command index](/en/commands/)

**Function**: Remove unwanted layers and their children. If a layer contains shared block members, instances on other layers may also be removed.

**Run**: Enter `rsDeleteLayer` in the Rhino command line (opens a settings window).

## Panel guide

Only Study was selected, but Window-01 also appears in the dialog. Inspect the definitions and outside instances before proceeding.

<ClientShot command file="rsDeleteLayer-en.png" alt="rsDeleteLayer · Delete Layer" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select the layers to delete. Selecting a parent includes all descendants.
2. Review layer paths, object counts, block names and outside instances. Check the replacement layer if the current layer is included.
3. Cancel if anything must stay. Otherwise click Delete.

**Output**: Deletes the listed layers, objects and related definitions. Rhino Undo reverts the operation.

**Notes**: Use [rsCloseObjLayer](./rsCloseObjLayer) to hide contents temporarily. Check external references or nested dependencies if deletion is blocked.
