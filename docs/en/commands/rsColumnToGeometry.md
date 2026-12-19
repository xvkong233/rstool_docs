# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsColumnToGeometry · Column to Geometry

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Convert a parametric column to ordinary Brep geometry. This removes the parametric original, so keep a copy if needed.

**Run**: Enter `rsColumnToGeometry` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsColumnToGeometry/example.svg'
</script>

## Worked example

The left object has parametric controls. The right result is ready for direct editing with Rhino tools.

<ClientShot command :image-src="viewportImage" file="rsColumnToGeometry-en.png" alt="rsColumnToGeometry · Column to Geometry" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one or more parametric columns and press Enter.
2. Check the new standard Breps and continue editing them with Rhino geometry commands.

**Output**: Each selected object is replaced by a standard Brep. Use Rhino Undo to restore the original objects.

**Notes**: Conversion removes parametric editing. Duplicate the source first if you also need an editable parametric copy. Create parametric objects with [rsColumn](/en/commands/rsColumn).
