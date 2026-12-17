# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSurfaceGap: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d5947d96-72ae-49a5-b431-917c19b3b84b.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d5947d96-72ae-49a5-b431-917c19b3b84b.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSurfaceGap · Surface Gap

> Module: Geometry / Surfaces

[← Back to command index](/en/commands/)

**Function**: Inset the boundaries of single-face surfaces to leave joints between panels.

**Run**: Enter `rsSurfaceGap` in the Rhino command line (command-line interaction).

**Workflow**:

1. Select individual single-face surfaces or groups of them. Separate the required faces from polysurfaces first.
2. Enter the inset for one side. Insetting two adjoining coplanar panels by 3 mm each gives a gap of about 6 mm.
3. Successful surfaces are replaced in place. Check the skipped count and reasons, then retry narrow panels with a smaller inset.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Inset distance | Inset distance | length |  |  | Use model units. The value must exceed the absolute document tolerance. |

**Notes**: Copy the originals first if you need them for comparison. Faces without usable boundaries or a remaining inner region are skipped.
