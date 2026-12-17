# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ObjectsExport: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/FileExport_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ObjectsExport

> Module: Grasshopper Components / Util

[← Grasshopper component index](./grasshopper)

**Function**: Save selected types of input geometry (curves, Breps, and meshes) to a separate Rhino 3DM file and report the path, counts, and write status.

**Usage**:

1. Find the component under RSTool → Util in Grasshopper.
2. Connect curves, Breps, and meshes to Objects and enter a .3dm path in FilePath. Leave On false to inspect Status first.
3. Enable AllowPartial if you want to skip invalid objects and save the rest. Switch On from False to True, then check Written, Skipped, and Status.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| On | On | Boolean | False |  | Switch from False to True to export once. |
| Objects | Objects | Geometry list |  |  | Brep, Mesh or Curve |
| FilePath | FilePath | Text |  |  | Full 3DM path. Existing files are preserved. |
| AllowPartial | Partial | Boolean | False |  | Allow unsupported objects to be skipped. |

Use a new path if a file already exists at the destination.

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Path | Path | Text | Requested or actual output path |
| Written | Written | Integer | Objects written in this run |
| Skipped | Skipped | Integer | Number of invalid or unsupported objects |
| Status | Status | Text | Preview, result or reason skipped. |
