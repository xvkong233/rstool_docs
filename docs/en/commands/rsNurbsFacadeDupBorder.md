# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsNurbsFacadeDupBorder · Duplicate NURBS facade borders

> Module: Paneling & Facades

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Extract open borders of the NURBS facade as curves for openings and trim.

**Run**: Enter `rsNurbsFacadeDupBorder` in the Rhino command line (command-line interaction).

**Workflow**:

1. Exit grip or subobject selection and select the whole NURBS facade.
2. Complete DupBorder. Closed units may have no naked edges. Use [DupEdge](./rsNurbsFacadeDupEdge) for component edges.

**Notes**: The parametric object stays editable. Repeat the operation after design changes to update the drawing.
