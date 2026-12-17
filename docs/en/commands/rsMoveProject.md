# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMoveProject: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9c8d504c-6225-50d8-a17e-51e1e49a6635.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9c8d504c-6225-50d8-a17e-51e1e49a6635.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMoveProject · Move Project

> Module: Geometry / Object Transforms

[← Back to command index](/en/commands/)

**Function**: Place each object on a target surface by projecting the bottom center of its world bounding box along Z.

**Run**: Enter `rsMoveProject` in the Rhino command line (command-line interaction).

**Workflow**:

1. Select the objects to move, then the target surfaces, meshes or SubD.
2. The command looks along world +Z first and tries −Z if it misses. Check the number of misses.

**Notes**: If targets lie above and below, the upper hit takes priority. Missed objects stay in place.
