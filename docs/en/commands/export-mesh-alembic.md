# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Export Mesh Alembic: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ExportMeshAlembic_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Export Mesh Alembic

> Module: Grasshopper Components / Animation

[← Grasshopper component index](./grasshopper)

**Function**: Write a mesh sequence or frame-by-frame Grasshopper results to Alembic (.abc), with support for changing mesh topology.

![The icons and prompts of the Export Mesh Alembic operator on the Grasshopper canvas (including running alarm status)](../../assets/ExportMeshAlembic/image1.jpg)
*Earlier Mesh ABC layout in Grasshopper. Current input labels are expanded, and the component includes controls for timeline and slider playback.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Usage**:

1. Find the component under RSTool → Animation in Grasshopper.
2. For a precomputed mesh sequence, connect the meshes to Frames in order, fill in File Path, and set Frame Rate. Switch Export from False to True to start.
3. To solve while exporting, wire Frame or Fraction from ABC Timeline directly to this component’s Frame input. Drive the definition with that same timeline and connect its mesh output to Frames. Then choose Play and Export ABC from the timeline’s context menu. A directly connected Number Slider can also drive export from the Mesh ABC context menu.
4. Watch Progress and Frames Written. Check Success and Message for the outcome and File Path for the actual output location.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Frames | Frames | Mesh list | Optional |  | List mode uses one mesh per frame. Playback records all meshes from the current solution as one frame. |
| File Path | File Path | Text |  |  | Target .abc path; relative paths use the saved GH document directory. |
| Export | Export | Boolean | False |  | In list mode, triggers one export on a False-to-True transition. |
| Cancel | Cancel | Boolean | False |  | Cancels the running export and cleans its temporary file. |
| Frame Rate | Frame Rate | Number | 30 | > 0 | Frames per second for lists and sliders. ABC Timeline supplies its own frame rate. |
| Start Frame | Start Frame | Integer | 0 |  | First frame for lists and sliders. ABC Timeline supplies its own Start. |
| Up Axis | Up Axis | Integer | 0 | 0 / 1 | 0 keeps Rhino Z-Up; 1 rotates around X to Y-Up. |
| Scale | Scale | Number | Model units converted to centimeters |  | Leave empty to convert Rhino model units to centimeters (m ×100, mm ×0.1). A supplied number is used as the coordinate multiplier. |
| Overwrite | Overwrite | Boolean | False |  | Allows atomic replacement of an existing target file. |
| Object Name | Object Name | Text | MeshAnimation |  | Internal Alembic mesh name; invalid characters are replaced. |
| Frame | Frame | Number | Optional |  | Connect ABC Timeline Frame or Fraction, or a single Number Slider, directly. |
| End Frame | End Frame | Integer | Optional |  | Last frame to record during slider playback, inclusive. |
| Slider Range | Slider Range | Domain | Full slider range |  | Sets the slider playback range. Leave empty to use the full slider range. |

With [ABC Timeline](./abc-timeline) connected, the timeline provides the range, frame rate, and playback controls. The corresponding inputs are hidden when unwired, and existing wires are preserved. The saved FPS label is updated to Frame Rate. The file is written to a temporary location and published to the destination on success.

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Success | S | Boolean | Whether the most recent export succeeded. |
| File Path | P | Text | Absolute output path actually used. |
| Progress | P | Number | Current export progress from 0 to 1. |
| Frames Written | F | Integer | Number of frames written to the temporary Alembic file. |
| Message | M | Text | Bilingual status, warning, or error message. |
