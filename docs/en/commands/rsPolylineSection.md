# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPolylineSection: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/792079b5-ce85-5645-a776-da2a23504100.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/792079b5-ce85-5645-a776-da2a23504100.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPolylineSection · Polyline section

> Module: Views & Documentation / Annotation & Documentation

[← Back to command index](/en/commands/)

**Function**: Create a polyline section

![Jogged section settings and the section preview in Rhino](../../assets/rsPolylineSection/image1.jpg)
*Check the section in the viewport and adjust its direction, depth, fill and vertices in the panel.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsPolylineSection` in the Rhino command line (opens a settings window).

**Workflow**:

1. Choose New Section to pick a polyline, or use Create from Curve to select an existing horizontal open curve.
2. Pick a point on the viewing side to set the direction and section depth. Adjust the label, direction, fill and end symbols as needed.
3. Use Pick Section to select an existing section line or end symbol in the viewport, then adjust the location, vertices and other settings.

**Notes**: Use a jogged section to control model display along a bent path. Manage multiple sections and their activation by viewport with [rsSectionPositionPanel](/en/commands/rsSectionPositionPanel). You can draw and edit sections in a 3dm opened read-only. To save changes, use Save As to write a separate file.
