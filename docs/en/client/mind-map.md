# Mind Map

Choose **Creative Tools → Mind Map** in the RSTool client, or run `rsMindMap` in Rhino. You can organize nodes and adjust layouts and palettes independently. Connect Rhino and select a target document when you want to add a viewport image or linework.

## Using the interface

Click the numbers to explore the map, starting at the blue Waterfront Library topic. Try adding “Elevations” as a child of Presentation, then attach Rhino linework to it.

<ClientShot file="mind-map-en.jpg" alt="Waterfront Library mind map with the node editing toolbar at the top" caption="Select Waterfront Library, press Insert to add the first branch, then use Enter to add other design topics at the same level." />

## Build a mind map

Click **New** and double-click the central topic to enter a project name. To resume work, click **Recent** and check the file name and folder before opening a map.

Select a node on the canvas and finish editing its text before using these shortcuts.

| Goal | Action |
| --- | --- |
| Break a topic into smaller parts | Press `Insert` or click **Child**. |
| Add a topic at the same level | Press `Enter` or click **Sibling**. |
| Add a level above an existing branch | Select the branch and press `Alt+Insert` to insert a parent node. |
| Rename a node | Double-click it or press `F2`. |

`Tab` moves between controls. To select several branches, click **Multi-select**, then click individual nodes or drag a selection box from an empty part of the canvas. Click a selected node again to deselect it. Press `Delete` to remove the selected branches or `Esc` to exit multi-select mode.

## Change the layout and find nodes

Use **Layout** to switch between a two-sided mind map, logical structure, organization chart, catalog, timeline, or fishbone. Choose a color scheme under **Palette**. In a large map, press `Ctrl+F` to search node text and use **Previous** and **Next** to move between matches.

## Add Rhino content to a node

Choose the Rhino document at the top of the client, then select a single node in the map. When importing linework, select the curves in Rhino when prompted and press `Enter` to confirm.

| Control | What it adds |
| --- | --- |
| **Rhino Capture** | An image of the active Rhino viewport in the connected document. |
| **Rhino Vectors** | The Rhino viewport projection of selected curves, inserted into the node as SVG. |
| **CPlane Vectors** | The projection of selected Rhino curves onto the construction plane. |
| **Remove Image** | Clears the image from the selected node. |

To include hidden lines from a model, generate the linework in Rhino first and select the resulting curves.

## Save and export

Press `Ctrl+S` to save. New maps default to `.rsmind`. Use `Ctrl+Shift+S` to save a separate copy. **Open** also accepts compatible JSON mind maps. To include the entire map in a presentation, click **PNG** or **SVG** to export it.

Each map has its own tab and undo history. Switching client tools preserves the workspace. When closing an unsaved file, you can save it, discard changes, or cancel.

[Back to client tools](/en/client/) · [rsMindMap command](/en/commands/rsMindMap)
