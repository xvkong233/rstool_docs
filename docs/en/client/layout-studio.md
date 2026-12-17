# Layout Studio (Preview)

Build a multi-page presentation from drawings, images, and text. Use parent pages to repeat layouts, headers, and footers, then check the layout and export it as a PDF.

## Open Layout Studio

Sign in to the RSTool client and go to **Creative Tools → Layout Studio**. Rhino plug-in versions that support the shortcut can also run [`rsLayoutStudio`](/en/commands/rsLayoutStudio). You can create and edit a layout, place local files, and export a PDF directly from the client.

## Using the interface

Choose **Tutorial samples → 01 Architectural booklet** in the top toolbar. Select page 2, **Cover**, on the left. Click a number below to find the page, frame, and link controls.

<ClientShot file="layout-studio-en.jpg" alt="The Tidal Commons cover showing page thumbnails, a three-column page, and its properties" caption="Page 1 contains the walkthrough. Page 2 is the cover. The 420 × 297 mm label above the canvas is the size of an A3 landscape sheet." />

## Lay out a cover

**Read the grid.** The title occupies the left column and the photograph spans the other two. Click a blank area of the page to see margins, columns, and gutter width in **Properties**. Select the picture and the same panel switches to frame settings.

1. **Edit the title.** Double-click the Tidal Commons text frame and enter your project name. If the title wraps awkwardly, adjust the frame width, font size, and line spacing.
2. **Replace the photograph.** Select the large frame on the right and choose **Replace picture**. Use **Fill proportionally** for a cover photo. The frame crops any excess. For a site plan, try **Fit proportionally** to keep the title and scale bar visible.
3. **Reframe the picture.** If the entrance is cut off, choose **Adjust picture on canvas**. Drag the picture inside the fixed frame and use an orange corner handle to resize it proportionally. Press `Esc` to return to frame editing. **Reset framing** restores the default crop.
4. **Check alignment.** Drag the frame to align its top edge with the title area. Press `W` to hide the guides and judge the space around the title and photograph. Press it again to continue editing.

## Build a multi-page booklet

| Task | Steps |
| --- | --- |
| Repeat a project name and page number | Open **Parents**, add the name, and choose **Insert page number**. Return to **Pages** and assign the parent in the properties of each interior page. Leave the cover set to None. |
| Continue a long description | Draw an empty text frame in the next column or on the next page. Select the first frame, choose **Link text frame** or the red overflow button, and click the empty frame. Later edits flow through the linked frames. |
| Create a table of contents | On the first page of each section, choose **Add section** and enter its title. On the contents page, use **Draw table of contents** to create a frame. Increase its height if entries overflow. |
| Add a room area schedule | Use **Draw table** to define the area. Select the table and choose **Edit table** to change cells, rows, and columns. Check the bottom row in Preview for clipping. |
| Review a two-page spread | Choose **Facing** and check whether titles, labels, or key parts of a picture cross the gutter. Try **02 Editorial spread & handoff** for more practice. |

## Build and export a publication

Start your own booklet with **New project** or **Report template**. For an existing InDesign document, choose **Import InDesign**, select an `.indd` or `.idml` file, and check the import report for font and layout changes.

### Find issues before export

Save the editable `.rslayout` project, then run **Preflight**. Enlarge or link frames to fix overset text. Use **Links** to relink missing pictures. Direct PDF export is available in the desktop client.

<ClientShot file="layout-preflight.png" alt="Preflight lists pages with objects outside the sheet and clipped tables, with links to the parent page" caption="Select an issue to find it. If several pages show the same overflow, go to the parent page, fix the object there and run Preflight again." />

Choose **Export PDF** for the entire booklet. To share just the cover and selected drawings, use the adjacent arrow and choose **Export PDF by page**. For example, `2, 4-6` exports pages 2, 4, 5, and 6 with their original numbering.

## Bring in drawings and artwork

- **Rhino drawings** — Export a PDF from Rhino first. For a floor plan in a picture frame, choose **Place PDF drawing** and select one page. To add a drawing set as separate booklet pages, choose **Insert pages from PDF** and enter a range.
- **Edit a rendering or diagram** — Right-click a linked frame and choose to edit in [Image Studio](./image-studio) or [Vector Studio](./vector-studio). Save your changes and choose **Send to Layout Studio** to return the artwork to its original frame.
- **Refresh a picture** — In **Links** on the right, select the source and choose **Update link**. If the file moved, choose **Relink** and select its new location.
- **Hand off an editable project** — Choose **Package project**, review the report, and include the `Links` folder with the project.

[Back to client tools](/en/client/)
