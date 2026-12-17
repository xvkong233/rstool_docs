# <span class="rstool-command-icon rstool-command-icon--heading" title="rsEscalator: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/61110f96-bba2-593b-a676-74f10b97a70f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/61110f96-bba2-593b-a676-74f10b97a70f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsEscalator · Escalator

> Module: Architecture / Stairs & Ramps

[← Back to command index](/en/commands/)

**Function**: An editable parametric escalator or moving walkway with the corresponding steps or belt, rails, platforms and other components.

![Previous escalator settings window and an escalator model in Rhino](../../assets/rsEscalator/image1.png)
*Previous interface. In 2.0, pick a base point and a direction point, then choose Escalator or Moving Walkway in the same panel.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsEscalator` in the Rhino command line (opens a settings window).

**Workflow**:

1. Pick a base point and a direction point in the viewport to set the starting position and orientation.
2. Choose Escalator or Moving Walkway. For an escalator, floor height controls the rise. For a walkway, set its length and angle. An angle of 0° produces a horizontal walkway.
3. Use a preset or enter the width and angle directly. Adjust the pit depth and end platforms as needed.
4. Check the viewport preview and choose Generate. Select the object later and use Properties to apply changes.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Floor height / Length | Floor height / Length | Length | 4 m / 12 m | 0.1–20000 m | Enter the floor height for an escalator or travel length for a moving walkway. |
| Pit depth | Pit depth | Length | 1.1 m | 0.1–20000 m | Recess depth at the starting end. |
| Platform length | Platform length | Length | 2 m | 0.1–20000 m | Length of the horizontal transition at the ends. |
| Width | Width | Length | 1.2 m | 0.5–20000 m | Common widths depend on the selected type and angle. |
| Angle | Angle | Angle | Escalator 30° / walkway 0° | Escalator 1–60° / walkway 0–60° | Use 0° for a horizontal moving walkway. |

**Notes**: Length fields are shown in meters and width presets in millimeters. The picked points set the start and orientation. The parameters determine the final length and rise. The illustration may show a previous version. Follow the placement and type selection described here for 2.0.
