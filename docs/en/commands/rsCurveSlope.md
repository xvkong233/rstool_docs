# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCurveSlope: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ce14bfc9-9210-55b0-acbd-65dd503f2156.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ce14bfc9-9210-55b0-acbd-65dd503f2156.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCurveSlope · Curve Slope

> Module: Geometry / Curves

[← Back to command index](/en/commands/)

**Function**: Grade an open curve by its horizontal path length while keeping the plan of the road or ramp.

**Run**: Enter `rsCurveSlope` in the Rhino command line (opens a settings window).

**Workflow**:

1. Select one or more whole open curves. S and E mark the start and end in the preview.
2. If the ends already have different elevations, read their difference to smooth out local rises and dips. For level ends, specify a slope or total rise.
3. Check plan length, slope deviation and control point count. Enable Keep original curves to compare the result with the source, then click Apply.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Slope (%) | Slope (%) | percentage |  |  | A positive value climbs and a negative one descends. Reverse the starting end in manual modes. |
| Total rise | Total rise | length |  |  | Distribute the rise from the starting end. Enter zero to flatten the curve. |
| Fitting | Fitting | option |  |  | Prioritize accuracy to allow more control points, or keep the control structure for easier editing with some local slope variation. |
| Keep original curves | Keep original curves | toggle | Off |  | Off replaces the curves in place. Undo restores the entire batch. |

**Notes**: For example, a bend measuring 30 m along its world XY projection rises 1.5 m at 5%. Measure along the bend to get the correct run.
