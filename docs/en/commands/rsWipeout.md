# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWipeout: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b1194c76-750b-50f9-a1d1-02b9ea05adb2.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b1194c76-750b-50f9-a1d1-02b9ea05adb2.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWipeout · Wipeout

> Module: Views & Documentation / Annotation & Documentation

[← Back to command index](/en/commands/)

**Function**: Mask linework behind symbols or text in a 2D drawing while keeping the geometry and source boundary intact.

**Run**: Enter `rsWipeout` in the Rhino command line (command-line interaction).

**Workflow**:

1. Select a closed planar curve or choose Polygon and pick vertices. Close the polygon after at least three points.
2. Check the draw order against the annotations. Run the command again and use Front or Back to adjust it.
3. Check the frame before printing. Use ScreenOnly for a boundary visible only while editing.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Edit | Edit | option |  |  | Pick one existing mask and supply its new boundary. |
| Frame | Frame | option | ScreenOnly |  | Hidden suppresses the frame. Visible includes it in prints. ScreenOnly shows it on screen. |
| Upgrade | Upgrade | option |  |  | Convert legacy hatch-based wipeouts to dedicated objects. Ordinary hatches are excluded. |

**Notes**: Wipeouts are intended for 2D drawings. The background fill can be visible over gradients, images or 3D renderings.
