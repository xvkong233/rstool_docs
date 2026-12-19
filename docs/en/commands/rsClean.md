# <span class="rstool-command-icon rstool-command-icon--heading" title="rsClean: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/72bfdaee-bc7d-53ee-9f3f-6c626696ca64.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/72bfdaee-bc7d-53ee-9f3f-6c626696ca64.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsClean · Deep Clean

> [rsMenu](./rsMenu) → **Assist** → Deep Clean

[← Back to command index](/en/commands/)

**Function**: Find unused resources and duplicates before handover. Review the analysis before deleting or merging anything.

**Run**: Enter `rsClean` in the Rhino command line (opens a settings window).

## Panel guide

Choose checks above and review proposed changes and execution results below.

<ClientShot command file="rsClean-en.png" alt="rsClean · Deep Clean" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Exit block or group editing, select the checks and click Analyze current document.
2. Review removals, merges and skipped items. Analyze again after editing the model or changing options.
3. Click Clean when the scope is correct and check the report.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Clean up unused materials | RemoveUnusedMaterials | toggle | true | on/off | Delete unreferenced materials from the document |
| Clean up empty layers | RemoveEmptyLayers | toggle | true | on/off | Delete empty layers |
| Clean up unused block definitions | RemoveUnusedBlockDefinitions | toggle | true | on/off | Remove unreferenced block definitions |
| Merge duplicate materials | Merge duplicate materials | toggle | On |  | Merge unused duplicates with matching names and contents only. |
| Merge layers by full path | Merge layers by full path | toggle | On |  | Compare full paths to distinguish identically named sublayers. |
| Check duplicate block names | Check duplicate block names | toggle | On |  | Report duplicate names without merging definitions. |

**Output**: Analyze the document, remove unused resources and inspect duplicate materials, layers and block definitions.

**Notes**: Duplicate block names are reported only. Unused definitions can still be removed if you also enable that cleanup option.
