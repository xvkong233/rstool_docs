# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPolylineSection: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/792079b5-ce85-5645-a776-da2a23504100.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/792079b5-ce85-5645-a776-da2a23504100.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPolylineSection · Polyline Section

> [rsMenu](./rsMenu) → **Drafting** → Polyline Section

[← Back to command index](/en/commands/)

**Function**: Cut along a jogged route to show an offset stair and atrium in one section.

**Run**: Enter `rsPolylineSection` in the Rhino command line (opens a settings window).

## Panel guide

Create the section near the bottom first, then set depth, direction and fill above.

<ClientShot command file="rsPolylineSection-en.png" alt="rsPolylineSection · Polyline Section" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Draw a new section or select an open horizontal curve.
2. Pick on the viewing side to set direction and depth. Enable it in this viewport.
3. Add or remove bends to include another room and align the view to inspect the cut.

## Example output

![Jogged section settings and the section preview in Rhino](../../assets/rsPolylineSection/image1.jpg)
*Check the section in the viewport and adjust its direction, depth, fill and vertices in the panel.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Output**: Create a polyline section

**Notes**: Use a jogged section to control model display along a bent path. Manage multiple sections and their activation by viewport with [rsSectionPositionPanel](/en/commands/rsSectionPositionPanel). You can draw and edit sections in a 3dm opened read-only. To save changes, use Save As to write a separate file.
