# Material Library

Organize and preview local materials in the RSTool client. When you find a material you want, import it into a Rhino document or assign it directly to objects or layers.

## Open the material library

Sign in to the RSTool client and go to **Creative Tools → Material Library**. You can also run [`rsMaterial`](/en/commands/rsMaterial) in Rhino to open the same tool.

You can browse folders, search, and save favorites in the client. Before importing or assigning a material, connect Rhino and confirm the target instance and document in the client. If you have several models open, check the document name first. Generating some native `.rmtl` thumbnails also requires Rhino.

## Using the interface

Before trying a wood finish on one wall, check the Rhino file name above the cards. Click the numbers to find a material, set its scale and apply it to just that wall.

<ClientShot file="material-library-en.jpg" alt="Material Library showing a local texture folder, thumbnails and Mapping" caption="Choose the root folder containing your textures. Use search or favorites on the left. Each card shows the material name and detected maps." />

## Organize and browse materials

1. Click **Choose Root Folder** and select the local folder containing your materials and textures. Keep your existing subfolders and use the folder tree to navigate them.
2. Keep a texture set in one folder and give its files a shared material name, such as `Stone_base_color.jpg`, `Stone_normal.png`, and `Stone_roughness.png`. The library groups textures and identifies map slots from their names. Rhino's native `.rmtl` material files are also supported.
3. Search by name or sort by name or date. Adjust the thumbnail size to control how many materials you can see, and open the preview for a closer look. Star frequently used materials and use **Recent** to switch back to an earlier root folder.
4. Click **Refresh** after adding or moving files to scan the folder again.

To receive the material library curated by the RSTool team, share an RSTool-related video on WeChat Moments, take a screenshot of the post, and contact RSTool customer service. Once you have the files, extract them and select the resulting folder as your library root.

## Import or assign a material

Right-click a material card or open its preview, then choose an action.

| Action | How to use it |
| --- | --- |
| Import Material | Add the material to the current Rhino document's material list for later use. |
| Assign To Object | Select the objects in Rhino first, then assign the material from the client. If nothing is selected, follow Rhino's prompts to pick or window-select objects, then press Enter to finish. |
| Assign To Layer | Select an object on the target layer to set the layer's material. Other objects whose material source is **By Layer** also display the new material. |
| Assign To Same-Material Objects | Select an object with the old material as a sample. RSTool applies the new material to editable objects in the document that currently use the same material. |

### Adjust automatic texture mapping

Click **Mapping** at the top of the library. Use **Rectangle (Planar)** for flat surfaces, or try **Box** for objects with multiple sides such as walls and boxes. The default mapping size represents 5 meters and is converted to the target document's units when Rhino is connected. If the objects already have the mapping you want, turn off automatic mapping before assigning the material.

<ClientShot file="material-mapping-en.jpg" alt="Automatic Texture Mapping with Box selected and a size of 5,000 mm" caption="The model uses millimeters, so 5,000 means 5 meters. Box uses that size for all three dimensions." />

## Common questions

- **Why can I browse materials but not import them?** Check that you are signed in, your device and tool are authorized, and a connected Rhino document is selected. If Rhino is waiting for an object selection, follow its command prompt to finish.
- **Why is the thumbnail blank?** HDR, EXR, and TGA textures may show a placeholder. Import the material and check the result in Rhino's Materials panel.
- **Why does the texture look out of scale?** Check the automatic mapping type, size, and document units. If an individual map has no effect, check the loaded map slots in Rhino's Materials panel.

[Back to client tools](/en/client/)
