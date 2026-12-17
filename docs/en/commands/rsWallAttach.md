# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallAttach: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e21649df-5d5d-5e77-a74a-69e4012b171d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e21649df-5d5d-5e77-a74a-69e4012b171d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallAttach · Attach Walls to Slabs or Surfaces

> Module: Architecture / Walls and Editing

[← Back to command index](/en/commands/)

**Function**: Fit the top or base of a parametric 3D wall or curtain wall to a slab or surface.

**Run**: Enter `rsWallAttach` in the Rhino command line (command-line interaction).

**Workflow**:

1. Select one or more parametric 3D walls or curtain walls.
2. Choose Top or Base in the command line. Pick a slab or surface, or use Ctrl+Shift to pick a face. You can pick adjoining faces together.
3. Press Enter to review the orange preview, then Enter to accept or Esc to cancel. Set the top and base independently.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Top / Base | Top / Base | Option | Last used | Top / Base | Set each end independently. |
| Offset | Offset | Length | 0 on first use | Model units | Offsets along world Z. Positive values go up. |
| Linked | Linked | Toggle | On on first use | Yes / No | With linking on, the attachment can update when its target changes. |
| SlabFace | SlabFace | Toggle | Near | Near / Far | Near uses the slab underside for a wall top and its upper face for a wall base. Choose Far to swap these choices. |

**Output**: Updates the top or base of the selected walls or curtain walls while preserving parametric editing and valid openings.

**Notes**: For a wall under a sloping roof or slab, attach the top first and handle the base separately. If the preview fails, check face coverage, wall height and clearance around existing openings. Use [rsWallDetach](/en/commands/rsWallDetach) to restore the profile before attachment.
