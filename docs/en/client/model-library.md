# Model Library

Choose **Creative Tools → Model Library** in the RSTool client, or run `rsModel` in Rhino. You can browse, search, and favorite local models without a Rhino connection. To place a model, connect Rhino and select the target instance and document at the top of the client.

## Preparing the model library

Organize your `.3dm` models into subfolders, click **Choose Root Folder**, and select the folder that contains them. Click **My Resources** at the top right to see assets on your account. Use the folder tree to switch categories. Search, filter to favorites, or sort by name or date to narrow the list. Double-click a model card for a larger preview. Click **Refresh** after changing the library contents. You can still try importing a model that has no embedded thumbnail.

To request the RSTool curated model library, share an RSTool video on WeChat Moments, keep a screenshot of the post, and contact RSTool support.

## Using the interface

Use the desks in the picture as an example. Click a number to locate the furniture folder and the buttons for placing one desk or furnishing a whole row.

<ClientShot file="model-library.png" alt="Model Library showing office desk sets, the folder tree, and the three block definition options" caption="Browse folders or search on the left. Switch between Grid and List or change the thumbnail size at the top right. The example is waiting for Rhino to connect before placement." />

## Place models in Rhino

1. Select the target document in the client, then choose a model and its **Definition Type**.
2. Click **Import One** to place it once. Click **Import Multiple** to place the same model at several points in Rhino.
3. Pick the placement point in Rhino and follow the command prompt to confirm the rotation. Use `Angle` or `Rotate90` to adjust the orientation.

| Definition type | When to use it |
| --- | --- |
| **Embedded** | Store the model in the Rhino document so it can travel with the file. |
| **Embedded and Linked** | Store a copy in the document and retain a link to the source file. |
| **Linked** | Reference the source file. When you move or deliver the document, make sure the recipient can still access that source. |

Models are placed from the center of their base, with source units converted to the target document's units. Imports retain nested blocks, layers, materials, and source user data. Each placement can be undone separately.

## Troubleshoot placement

- **You can browse the library, but Rhino does not prompt for a point.** Check the connected Rhino document at the top of the client, then retry the import.
- **A nested block name conflicts.** Resolve the name collision between the asset and the target document, then retry. Existing definitions are protected.
- **A linked model cannot find its source later.** Check the original `.3dm` location and access permissions. Choose **Embedded** before placement if you need to deliver the document on its own.

[Back to client tools](/en/client/) · [rsModel command](/en/commands/rsModel)
