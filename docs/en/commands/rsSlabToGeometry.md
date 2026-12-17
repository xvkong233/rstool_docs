# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsSlabToGeometry · Slab to Geometry

> Module: Architecture / Building Elements

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Convert parametric slabs to standard Breps for direct modeling.

**Run**: Enter `rsSlabToGeometry` in the Rhino command line (command-line interaction).

**Workflow**:

1. Select one or more parametric slabs and press Enter.
2. Check the new standard Breps and continue editing them with Rhino geometry commands.

**Output**: Each selected object is replaced by a standard Brep. Use Rhino Undo to restore the original objects.

**Notes**: Conversion removes parametric editing. Duplicate the source first if you also need an editable parametric copy. Create parametric objects with [rsSlab](/en/commands/rsSlab).
