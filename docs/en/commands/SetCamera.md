# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="SetCamera: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/Camera_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> SetCamera

> Module: Grasshopper Components / Animation

[← Grasshopper component index](./grasshopper)

**Function**: Set the camera for a Rhino viewport from Grasshopper and optionally extract mesh outlines from that camera.

**Usage**:

1. Find the component under RSTool → Animation in Grasshopper.
2. Connect Location and Target, then set Len, Bias, Up, and the IsParallel projection mode as needed.
3. By default, the camera remains pinned to the viewport where you first enable it. Enable Follow to control whichever viewport is active, or switch On off to release the binding.
4. Connect meshes to Mesh if you need outlines from the controlled camera.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| On | On | Boolean | False |  | Enable camera control |
| Location | Location | Point |  |  | Camera location |
| Target | Target | Point |  |  | Camera target |
| Len | Len | Number | 30 |  | Lens length |
| Bias | Bias | Number | 0 |  | Camera rotation angle |
| Up | Up | Vector | Z axis |  | Camera up vector |
| Mesh | Mesh | Mesh list | Optional |  | Mesh to outline |
| IsParallel | IsParallel | Boolean | False |  | Use parallel projection |
| Follow | Follow | Boolean | False |  | Follow the active viewport or pin the initial one. Switch On to False to release. |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| cameraPlane | cameraPlane | Plane | Camera plane |
| meshOutLines | meshOutLines | Curve list | Mesh outlines |
