# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="MaterialPlus: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/MaterialPlus_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> MaterialPlus

> Module: Grasshopper Components / Display

[← Grasshopper component index](./grasshopper)

**Function**: Create a Rhino material with basic color and map settings.

**Usage**:

1. Find the component under RSTool → Display in Grasshopper.
2. Start with DiffuseColour or DiffuseTex and connect Material and the geometry to Grasshopper’s Custom Preview. After adding BumpTex, inspect it in a display mode with advanced GPU lighting.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| DiffuseColour | DC | Color | White |  | Diffuse color |
| DiffuseTex | DT | Text | Optional |  | Diffuse texture |
| AmbientColour | AC | Color | Black |  | Ambient light color |
| EmissionColour | EC | Color | Black |  | Emission color |
| Reflection | Rf | Number | 0 |  | Material reflectivity |
| Smoothness | Sm | Number | 0 |  | Surface smoothness |
| Transparency | Tr | Number | 0 |  | Material transparency |
| TransparencyTex | TT | Text | Optional |  | Alpha map |
| BumpTex | BT | Text | Optional |  | Bump map. Enable advanced GPU lighting in the display mode. |
| FresnelReflections | FF | Boolean | False |  | Enable Fresnel reflections |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Material | Ma | Generic data | Output material |
