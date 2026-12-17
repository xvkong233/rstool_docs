# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="NamedView: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/NamedViewList_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> NamedView

> Module: Grasshopper Components / Util

[← Grasshopper component index](./grasshopper)

**Function**: Reads named views in the current Rhino document.

**Usage**:

1. Find the component under RSTool → Util in Grasshopper.
2. Save a named view in Rhino, then solve with Update set to True. For a fixed-camera capture, select a name from NamedViewList and pass it to RhinoViewCaptureToFile.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Update | Update | Boolean |  |  | Get the list of named views |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| NamedViewList | NamedViewList | Text list | Named views in this document |
