# Profile Director Libraries

::: tip Start in Rhino to apply a style
Open the target file in Rhino, type `rsProfileDirector`, press Enter, and click **Open style library** near the top of the panel. For browsing and downloading alone, you can open the RSTool client directly.
:::

<ClientShot file="profile-director-rhino.png" alt="Rhino showing rsProfileDirector in the command line and the Open style library button outlined in red" caption="Click the button outlined in red for a complete style. The library button in the Profile tab below selects a single cross section." />

## Open the libraries

Try placing a railing along a curve.

1. Click **Open style library**. The client switches to the **Style library** tab. Check that the file shown at the top matches your Rhino document.
2. Select a railing, review its preview on the right, and click **Use style**. If the library is empty, [set up your local library](#download-and-set-up-the-local-library) first.
3. Back in Rhino, click **Pick curve path** to select an existing curve or **Draw path** to draw one. Click **Preview** to check the direction and post spacing, then click **Generate**.

## Using the interface

This is the client library you use after clicking **Open style library** in Rhino. Click a number to see where to choose a local folder, narrow the results and apply a style.

<ClientShot file="profile-director-en.jpg" alt="Profile Director with the local library folder, three tabs and a preview of the selected style" caption="Browse to your local folder, apply it and switch between styles, components and profiles. You can preview an item on the right before connecting Rhino." />

## Choose a library

| Library | Use it to |
| --- | --- |
| Style library | Apply a complete set of profile, component, and span settings. For example, choose a railing style, then generate it along your own path in Rhino. |
| Component library | Choose 3D parts such as posts and end pieces to place along a path. |
| Profile library | Choose a cross section for a continuous element such as a trim or handrail. |

## Download and set up the local library

Download the complete library using either link, then extract it with its folder structure intact. [Baidu Netdisk](https://pan.baidu.com/s/5zLhuX4hCtyEUVvoC1rHkmA) · [Google Drive](https://drive.google.com/file/d/14BEQIffkTACkzKiMitR35b6zeuNCczRn/view?usp=sharing)

1. On the library page, set **Source** to **Local** and click **Browse…**.
2. Select the extracted library root folder and click **Apply folder**. If the library has separate `Chinese` and `English` folders, select their parent folder. The client will load the folder for its interface language.
3. Use search, categories, or thumbnails to find items in each library.

## Apply assets in Rhino

**Can you see thumbnails but the Use style button is disabled?** Check that the client is connected to the right Rhino file. Keep the `rsProfileDirector` panel open and click **Open style library** there. Download online assets before applying them.

**Replacing just a post or a handrail?** Select the entry in the **Component** or **Profile** tab in Rhino. Open the matching library, then click **Use component** or **Use profile** in the client. See the [rsProfileDirector command reference](/en/commands/rsProfileDirector) for spacing, rotation, and offsets.

If your client version offers online resources, set **Source** to **Online** to browse official or community assets. Sign in and follow the prompts to claim, purchase, or download an item. To apply a downloaded asset, connect to the target document and open Profile Director in Rhino. You can check download progress in **Downloads**.

## Save and organize your own assets

- Once your settings are ready in Rhino, use **Save current style** in the client's style library. To update an existing style, use **Replace with current settings**.
- In the component or profile library, click **Add component from Rhino** or **Add profile from Rhino**, then follow the Rhino prompts to pick the geometry. You can update the name, category, and preview image of editable assets.
- While connected to Rhino, open **More** to import or export a ZIP for the current library. Exported styles include their component and profile dependencies. You can also import an individual `.3dm` file into the component or profile library.

[Back to client tools](/en/client/)
