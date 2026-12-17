# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Preview Materials: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/PreviewMaterials_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Preview Materials

> Module: Grasshopper Components / Display

[← Grasshopper component index](./grasshopper)

**Function**: Show input materials in Grasshopper preview.

**Usage**:

1. Find the component under RSTool → Display in Grasshopper.
2. Connect a Mesh with UVs, then set a color or Diffuse texture and check it in the Rhino viewport. Use white and zero transparency to inspect the texture’s own colors.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Mesh | Mesh | Mesh list |  |  | Mesh used to preview the material |
| Color | Color | Color list | Optional |  | Default color |
| Transparency | Transparency | Number list |  |  | Transparency from 0 to 1 |
| Diffuse | Diffuse | Text list | Optional |  | Diffuse texture file |
| Transparency Map | Transparency Map | Text list | Optional |  | Alpha texture file |
| HDR Map | HDR Map | Text list | Optional |  | HDR texture file |
| Bump Map | Bump Map | Text list | Optional |  | Bump map file |
| Shininess | Shininess | Number list | Optional |  | Specular intensity from 0 to 1 |

This component has no output ports.
