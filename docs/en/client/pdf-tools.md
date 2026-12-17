# PDF Tools

Choose **Creative Tools → PDF Tools** in the RSTool client, or run `rsPdfTool` or `rsPdfTools` in Rhino. Once you sign in and authorize your device, you can read, annotate, edit, and organize PDFs locally with Rhino closed.

## Open and read a booklet

Click **Open PDF** or drag a file into the reading area. Open several PDFs and switch between them using the tabs at the top. Click **Tools** in the upper right to hide or show the side panel.

## Using the interface

Click the numbers to explore this four-page booklet. Find the tools to mark a façade detail on page 2 or extract just pages 2 and 4 for a colleague.

<ClientShot file="pdf-tools-en.jpg" alt="The PDF reader displaying a sample design booklet with the PDF operations panel on the right" caption="Use the thumbnails on the left to jump to a page. Open Tools on the right to rearrange pages or export images." />

- **Jump to a page** — Click a thumbnail or a bookmark in the document outline, or enter a page number at the top and press `Enter`.
- **Check a spread** — Switch from **Single page** to **Facing pages**. Choose **Fit page** for an overview or hold `Ctrl` and scroll to zoom in on details.
- **Find text** — Press `Ctrl+F`, enter a keyword, and press `Enter`. Use thumbnails to navigate scans without a text layer.

## Add comments or edit the page

**Review a drawing** — Select text and click **Highlight selected text**. To mark part of a drawing, drag a rectangle with **Area highlight** or circle it with **Ink**. Use **Note** to add a comment. Click **Save annotated copy** to keep the original and create a copy with your comments.

**Change text or images** — In the right panel, choose **Edit page elements**. Double-click editable text, enter the replacement, and click **Apply edit**. Drag an image to move it, or select an item and click **Delete selected element**. Text in a scan or converted to outlines may be unavailable for individual editing.

::: warning Save a copy first if you need the original
After editing page elements, clicking **Save PDF** or pressing `Ctrl+S` writes your changes to the current file. To keep the original, duplicate it before editing. Editing a signed PDF invalidates its digital signature.
:::

## Organize pages

Choose an operation under **Organize pages** on the right. The current PDF joins the file list automatically. Check the list and page ranges before processing several files.

| Goal | Action |
| --- | --- |
| Merge or reorder pages | Choose **Merge and organize**. Use **Add files** to include more PDFs. Select files and use **Move up** or **Move down** to change their order. Click a file name to drag thumbnails into a new order, duplicate pages, or remove pages. This works with a single PDF too. |
| Split a PDF | Choose **Split** and select **Every page**, **Every N pages**, or **Custom groups**. Entering `1-3;4-6;7,9` creates three files. The last contains pages 7 and 9. |
| Extract, delete, or rotate pages | Choose the operation. The range defaults to the current page. Check other pages or enter a range in **Apply to pages**. Deleting pages must leave at least one page. Rotation options are 90°, 180°, and 270°. |

Enter `1-3,5` to include pages 1 through 3 and page 5. Use `odd` or `even` for odd or even pages. When merging, set a separate range for each file. For extraction, deletion, and rotation, the same range applies to every file in the list.

## Convert and compress

- **PDF to images** — Select pages and export PNG or JPEG images at 72–300 DPI. The default is 150 DPI. Lower the resolution if a page image is too large.
- **Images to PDF** — Add JPG, PNG, TIFF, or WebP files and drag the thumbnails into order. Each image becomes one page.
- **Compress** — Start with **Balanced**. Choose **Clear** for detailed drawings or **Extreme** for smaller files. Compression targets large images while preserving text and vectors.

## Protect and mark

- **Encrypt** — Set the owner password and choose whether to allow printing, copying, editing, annotations, and forms. To restrict opening the file, set a separate open password.
- **Decrypt** — Select a file, click **Input password**, and enter its known password. You can provide a different password for each file.
- **Watermark** — Enter the text, adjust opacity, font size, angle, and spacing, then check the preview. Use `all` to select every page in **Watermark** or **PDF to images**.

## Save and check the results

Choose an **Output folder** or leave it blank to use the source folder. Click **Start processing**. When processing finishes, click a PDF file name in the results to view it or select **Open output folder**. Processing creates new files and keeps existing files with the same name.

The reader accepts PDFs up to 2 GiB. For files over 512 MiB, split the document before saving annotations or editing page elements.

[Back to client tools](/en/client/) · [rsPdfTool command](/en/commands/rsPdfTool) · [rsPdfTools command](/en/commands/rsPdfTools)
