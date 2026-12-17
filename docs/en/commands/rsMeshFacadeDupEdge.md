# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsMeshFacadeDupEdge · Duplicate mesh facade edges

> Module: Paneling & Facades

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Extract all mesh topology edges, including internal edges, as straight segments.

**Run**: Enter `rsMeshFacadeDupEdge` in the Rhino command line (command-line interaction).

**Workflow**:

1. Exit grip or subobject selection and select the whole mesh facade.
2. Use [DupBorder](./rsMeshFacadeDupBorder) for open boundaries without the internal edges.

**Notes**: The parametric object stays editable. Repeat the operation after design changes to update the drawing.
