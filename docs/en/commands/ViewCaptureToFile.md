# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ViewCaptureToFile: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ViewCaptrueToFile_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ViewCaptureToFile

> Module: Grasshopper Components / Util

[← Grasshopper component index](./grasshopper)

**Function**: Captures the current Rhino viewport from Grasshopper and saves it to a specified path.

**Usage**:

1. Find the component under RSTool → Util in Grasshopper.
2. Activate the Rhino viewport to capture, then set FilePath, format, and dimensions. For a transparent background, choose PNG and enable PngTrans.
3. Switch On from False to True to capture once. Check Path and Status for the destination and result.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| On | On | Boolean | False |  | Switch from False to True to capture once. |
| FilePath | FilePath | Text |  |  | Full path. Match the image format. No overwrite. |
| ViewportBackgroundColor | ViewportBackgroundColor | Color | RGB(255, 255, 255) |  | Viewport background color |
| ImageFormat | ImageFormat | Integer | 0 | 0 / 1 | Output format · 0 = jpg · 1 = png |
| width | width | Integer | 1920 |  | Image width in pixels |
| height | height | Integer | 1080 |  | Image height in pixels |
| PngTrans | PngTransparent | Boolean | False |  | Use a transparent PNG background |

Use a new path if a file already exists at the destination.

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Path | Path | Text | Destination path |
| Status | Status | Text | Preview, save status or reason for failure |
