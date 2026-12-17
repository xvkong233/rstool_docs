# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ABC Timeline: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/AbcTimeline_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ABC Timeline

> Module: Grasshopper Components / Animation

[← Grasshopper component index](./grasshopper)

**Function**: Preview an animation frame by frame in Grasshopper, or pair the timeline with Mesh ABC to write the meshes computed at each frame to Alembic.

**Usage**:

1. Find the component under RSTool → Animation in Grasshopper.
2. Set Start Frame, End Frame, and Frame Rate. Connect an integer slider to Preview Frame to inspect a single frame.
3. Drive the definition with Frame or Fraction and choose Play Preview from the component’s context menu.
4. To export, also wire Frame or Fraction directly to the Frame input on Mesh ABC. Connect the resulting meshes to Frames, then choose Play and Export ABC from the timeline’s menu.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Start Frame | Start Frame | Integer | 0 |  | First frame of the animation. |
| End Frame | End Frame | Integer | 60 |  | Last frame of the animation, inclusive. |
| Preview Frame | Preview Frame | Integer | Start Frame |  | Connect a slider to preview a frame. Defaults to the start frame. |
| Frame Rate | Frame Rate | Number | 30 | > 0 | Playback and export rate in frames per second. |

End Frame is included. Use Cancel Playback in the context menu to stop. See [Export Mesh Alembic](./export-mesh-alembic) for export.

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Frame | Frame | Integer | Current frame number. For export, connect directly to the Frame input of Mesh ABC. |
| Fraction | Fraction | Number | Normalized time from 0 at Start to 1 at End. |
