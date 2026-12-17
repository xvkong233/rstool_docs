# Rhino Quick View

Open local models and drawings in the client to check layers, views, and drawing layouts. Sign in to the RSTool client with an account that has viewing access. Rhino does not need to be running.

## Open a model or drawing

Go to **Creative Tools → Rhino Quick View** and choose **Open model or drawing**. You can also drag a file into the viewer. The client chooses a viewer based on the file type.

## Using the interface

Click a number to locate the roof in the layer tree, hide it temporarily and return to a saved camera angle.

<ClientShot file="quick-view-model.png" alt="An architectural model in Rhino Quick View with the layer tree, display modes, named views, and navigation help" caption="Toggle layers on the left and switch display modes at the top. Click the question mark beside Named Views to see mouse controls and shortcuts." />

| File | What you can view |
| --- | --- |
| `.3dm` | Inspect the model, layers, named views, and sections saved in the file. |
| `.fbx`, `.3ds`, `.obj`, `.stl`, `.ply`, `.gltf`, `.glb`, `.dae` | Open a 3D model directly, rotate it to inspect details, or measure between two points. |
| `.dwg` / `.dxf` | View a 2D CAD drawing. Switch between model space, layouts, and layers as available. You can measure distances in model space and preview layouts. |
| `.skp` / `.r3dv` | These files open in the compatibility viewer. For compatibility viewing of `.3dm` or `.obj` files, or to prepare a viewer model package, choose **More → Compatibility viewer / Model package**. |

## Inspect a 3D model

To look under the roof in the example, expand **Architecture**, clear the **roof** checkbox, and double-click the courtyard to focus on it. Show the roof again and choose a saved camera angle from **Named Views**. Layer and view names depend on the file.

Use shaded mode for an overall view, or switch to white to study the form without material colors. Wireframe and X-ray help you see how parts overlap.

- **Navigate** — Drag with the right mouse button to rotate, drag with the middle button to pan, and scroll to zoom. Double-click an object to focus on it or press `F` to fit the model in the view. Choose **Iso** for an isometric view.
- **Check the facade** — Choose **Two-Point** to keep vertical lines upright. If the model blends into the background, open **Lighting & Shadows** and pick a **Background** preset, solid color, or gradient.
- **Check dimensions** — Choose **Measure** and click two points to see the distance. Press `Esc` to leave measurement mode.

## Inspect sections

Open **Section** and drag the X, Y, or Z slider to see inside the model. For a cut along a sloped roof or wall, choose **Pick Face Section** and click a face. Use **Flip Picked Section** to keep the opposite side. Choose **Clear Viewer Sections** when finished.

<ClientShot file="quick-view-sections-en.png" alt="Rhino Quick View section settings showing saved sections, cap fill and axis sliders" caption="Enable Show Saved Sections to see the cuts stored in a 3DM file. Use the X, Y and Z sliders for a temporary cut through the model." />

## Common questions

- **Why do some 3DM surfaces appear only as outlines?** Quick View primarily uses render meshes stored in the file. If a surface has no saved mesh, open it in Rhino, switch to a shaded display mode, save the model, and reopen it.
- **Why does my CAD drawing look different from the source application?** External references, proxy objects, underlays, and specialized fonts can display differently. Include a reference PDF when you need to share an exact view of the plotted result. [PDF Tools](./pdf-tools)
- **Why am I asked to sign in or authorize the client again?** Check the account and device status in the client, then reopen the file.

[Back to client tools](/en/client/)
