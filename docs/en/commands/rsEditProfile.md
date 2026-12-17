# <span class="rstool-command-icon rstool-command-icon--heading" title="rsEditProfile: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/40c2e794-3e17-59b4-9adb-f66c27dff672.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/40c2e794-3e17-59b4-9adb-f66c27dff672.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsEditProfile · Edit Elevation Profile

> Module: Architecture / Walls and Editing

[← Back to command index](/en/commands/)

**Function**: Edit the elevation outline of a 3D wall, curtain wall or window using closed curves.

**Run**: Enter `rsEditProfile` in the Rhino command line (opens a settings window).

**Workflow**:

1. Select a parametric 3D wall, curtain wall or window, or start profile editing from its Properties panel.
2. Export the current outline for reference, edit it and select the closed replacement curve. You can also draw using the panel tools.
3. For curved walls, choose the reference that suits the drawing. Draw on the wall to use the developed arc length. The projected front view uses the chord between the baseline endpoints.
4. Confirm after checking the boundary and existing openings. Choose Infill to put a curtain wall into a shaped wall opening.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Profile reference | Profile reference | option |  | Along wall, orthographic | Use the arc length for an unrolled elevation or the chord for a projected front view. Horizontal dimensions can differ. |

**Output**: An updated parametric building object, or a curtain wall inserted in the selected wall opening.

**Notes**: The two drawing references coincide on straight walls. Change a rectangle to an arch or other closed shape while keeping compatible window settings. To create a new window from an outline, use the profile option in [rsWindow](/en/commands/rsWindow).
