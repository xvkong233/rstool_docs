# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBlockObjectsToLayer: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0381a0ad-b875-53f4-b53a-a3f2a4624ba8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0381a0ad-b875-53f4-b53a-a3f2a4624ba8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBlockObjectsToLayer · Block Objects To Layer

> [rsMenu](./rsMenu) → **Layer** → Block Objects To Layer

[← Back to command index](/en/commands/)

**Function**: Move block instances and nested members onto one layer while preserving the appearance of layer-based materials.

**Run**: Enter `rsBlockObjectsToLayer` in the Rhino command line (opens a settings window).

## Panel guide

Two windows share the Window-01 definition. Even with one window selected, check the effect on the other instance.

<ClientShot command file="rsBlockObjectsToLayer-en.png" alt="rsBlockObjectsToLayer · Block Objects To Layer" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose the scope. Unless using all blocks, pick block instances in model space.
2. Pick a destination and review the layer, shared definitions and outside instances in the confirmation dialog.
3. Confirm the move only if the scope is right. Cancel to narrow it.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Block scope | Block scope | Option | Choose at run time | All, selected, same definition, same layers | Use definition for repeated windows and layer for a whole entourage layer. |

**Output**: Matching instances and related definition members move to the target.

**Notes**: Selected instances limits the outer instances. Members can still be shared. Linked and external definitions cannot be reorganized like local blocks.
