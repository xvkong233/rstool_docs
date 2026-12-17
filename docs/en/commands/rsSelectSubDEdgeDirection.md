# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSelectSubDEdgeDirection: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9bd0119e-e2ab-5aa4-9eba-9461a5589bd6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9bd0119e-e2ab-5aa4-9eba-9461a5589bd6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSelectSubDEdgeDirection · Select Co-Directional SubD Edges

> Module: SubD Tools / Editing Tools

[← Back to command index](/en/commands/)

**Function**: Select all edges with the same direction in the SubD quadrilateral area

**Run**: Enter `rsSelectSubDEdgeDirection` in the Rhino command line (command-line interaction).

**Workflow**:

1. Preselect one SubD cage edge or pick a starting edge when prompted.
2. If several edges are selected, indicate the starting edge. Selection follows quads and stops at non-quad faces.

**Notes**: Only takes effect for SubD regions of quad topology.
