# <span class="rstool-command-icon rstool-command-icon--heading" title="rsJoinMeshesByMaterials: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/aec84ebe-7904-58ad-be75-3893aa4dabfc.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/aec84ebe-7904-58ad-be75-3893aa4dabfc.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsJoinMeshesByMaterials · Merge meshes by material

> Module: Geometry / Meshes

[← Back to command index](/en/commands/)

**Function**: Combine meshes with matching layers and materials to simplify an imported model.

**Run**: Enter `rsJoinMeshesByMaterials` in the Rhino command line (command-line interaction).

**Workflow**:

1. Preselect or pick meshes. Choose the whole document explicitly for a global pass.
2. The default groups by layer and material. Enable cross-layer merging only to group by material alone.
3. Review the replacement count, output count and cross-layer groups before confirming.

**Notes**: A group needs at least two valid meshes. The result inherits the first valid mesh’s attributes. Unique attributes of other members are lost.
