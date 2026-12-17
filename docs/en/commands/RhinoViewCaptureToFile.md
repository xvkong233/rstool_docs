# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="RhinoViewCaptureToFile: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/RhinoViewCaptureToFile_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> RhinoViewCaptureToFile

> Module: Grasshopper Components / Util

[← Grasshopper component index](./grasshopper)

**Function**: Batch capture Rhino named views and save to file.

**Usage**:

1. Find the component under RSTool → Util in Grasshopper.
2. Save a named view in Rhino and connect its name to NamedViewName. Specify a full PNG or JPEG path in FilePath.
3. Switch Activate from False to True to capture once. Enable Stay if you want the active viewport to switch to the saved view afterward.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Activate | Activate | Boolean | False |  | Switch from False to True to capture once. |
| NamedViewName | View | Text |  |  | Name of the saved view |
| FilePath | Path | Text |  |  | Full output path for a PNG or JPEG file |
| Stay | Stay | Boolean | False |  | Switch the active view to the named view after capture. |

Use a new path if a file already exists at the destination.

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Path | Path | Text | Destination path |
| Status | Status | Text | Preview, save status or reason for failure |
