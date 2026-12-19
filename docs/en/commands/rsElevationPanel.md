# <span class="rstool-command-icon rstool-command-icon--heading" title="rsElevationPanel: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/1f62fe36-5c5e-51eb-bb22-1ef48e8a09cc.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/1f62fe36-5c5e-51eb-bb22-1ef48e8a09cc.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsElevationPanel · Elevation Panel

> [rsMenu](./rsMenu) → **Architecture** → Elevation Panel

[← Back to command index](/en/commands/)

**Function**: Manage floor elevations in a dockable Rhino panel and create linked 2D plans or live floor views from a 3D model.

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsElevationPanel` in the Rhino command line (opens a settings window).

## Panel guide

Use the upper controls for levels and model visibility and the lower controls for plans. If a window is missing, check whether the plan cut passes through its opening.

<ClientShot command file="rsElevationPanel-en.png" alt="rsElevationPanel · Elevation Panel" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run rsElevationPanel to open the dockable Elevation panel. Add, pick or select existing floors from the elevation list.
2. Select one or more floors. Under Floor Plans, set the relative cut height or absolute cut elevation, range above and below the floor, and fill style.
3. Choose Generate New 2D Plan and pick an insertion point for a plan you can edit and annotate independently. Choose Open Plan to view and select building objects in place.
4. Use Update Plan to refresh existing linked results after changing the 3D model. Live floor views also update as the source model changes.

**Output**: Manage floors, cut heights, plan styles and results in Rhino. Linked 2D plans and live floor views can coexist.

**Notes**:

## Create a 2D plan or open a live view

- **Generate New 2D Plan** adds independently editable 2D walls and openings, with room for manual drafting. Multiple plans are arranged side by side from the insertion point. Updates preserve independent additions. If linked objects have been manually edited, address the conflict shown in the panel first.
- **Open Plan** displays the live floor plan in place. From a model viewport it opens a floating top view. An active layout Detail can be bound to one floor. Selection and snaps refer to the original 3D objects.

The floor cut height and the elevation panel’s upper and lower clipping controls serve different purposes. A multistory wall can appear at several cut planes, with door and window openings shown according to their actual heights. The video may show the older panel. Use the above entries for plans in 2.0.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&bvid=BV1pjha66EsJ&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · rsElevationPanel Elevation Panel Overview (Bilibili)"></iframe>
*RsTool · rsElevationPanel Elevation Panel Overview (Bilibili)*
