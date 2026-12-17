# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Tween Mesh: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TweenMesh_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Tween Mesh

> Module: Grasshopper Components / Mesh

[← Grasshopper component index](./grasshopper)

**Function**: Interpolate corresponding vertices between two topologically compatible meshes to generate a transition mesh.

**Usage**:

1. Find the component under RSTool → Mesh in Grasshopper.
2. Duplicate Mesh A and move the copy’s vertices to make Mesh B with the same vertex order and face connectivity. Use t=0.5 for a midpoint and Lines to inspect correspondence.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Mesh A | A | Mesh |  |  | First mesh; corresponds to t = 0 and supplies the output topology. |
| Mesh B | B | Mesh |  |  | Second mesh; corresponds to t = 1. Vertex indices and face connectivity must match Mesh A. |
| t | T | Number | 0.5 |  | Tween position. 0 returns the Mesh A shape, 1 returns the Mesh B shape, and values outside this range extrapolate. |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Tween Mesh | M | Mesh | Mesh created by interpolating corresponding vertices while preserving Mesh A topology. |
| Lines | L | Line list | Lines joining corresponding vertices on Mesh A and Mesh B. |
| Points | P | Point list | Interpolated vertex positions at t, in mesh vertex-index order. |
