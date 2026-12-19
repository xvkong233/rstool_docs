# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsImportDynamicDwg · Import Dynamic DWG Blocks

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Import a DWG and convert recognized block visibility states into switchable component options.

**Run**: Enter `rsImportDynamicDwg` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsImportDynamicDwg/example.svg'
</script>

## Worked example

The door illustrates two states. Check the conversion count separately from the import count. Visible geometry may still be static.

<ClientShot command :image-src="viewportImage" file="rsImportDynamicDwg-en.png" alt="rsImportDynamicDwg · Import Dynamic DWG Blocks" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Check model units, run the command and choose a DWG. Keep the document and its units unchanged during import.
2. Compare the imported object count, detected dynamic instances and successful conversions in the command history. The component panel opens after a successful conversion.
3. Select a converted instance, switch visibility states and check the shape and placement against the drawing.

**Output**: Import a DWG and convert supported block visibility states to RSTool dynamic components.

**Notes**: The file limit is 512 MB. Extracting states requires AutoCAD 2024–2027 and the matching RSTool companion. Missing tools, unknown units or failed validation can leave ordinary imported objects. Check the converted count before relying on editable CAD behaviors.
