# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsImportDynamicDwg · Import Dynamic DWG Blocks

> Module: Dynamic Components / Creation

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Import a DWG and convert supported block visibility states to RSTool dynamic components.

**Run**: Enter `rsImportDynamicDwg` in the Rhino command line (command-line interaction).

**Workflow**:

1. Check model units, run the command and choose a DWG. Keep the document and its units unchanged during import.
2. Compare the imported object count, detected dynamic instances and successful conversions in the command history. The component panel opens after a successful conversion.
3. Select a converted instance, switch visibility states and check the shape and placement against the drawing.

**Notes**: The file limit is 512 MB. Extracting states requires AutoCAD 2024–2027 and the matching RSTool companion. Missing tools, unknown units or failed validation can leave ordinary imported objects. Check the converted count before relying on editable CAD behaviors.
