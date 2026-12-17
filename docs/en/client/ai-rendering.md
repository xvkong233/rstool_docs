# AI Rendering

Combine a local image or Rhino view with a prompt to generate architectural renderings. Compare several results, or select part of an image and refine that area.

## Open AI Rendering

In the RSTool client, go to **Creative Tools → AI Render**. Rhino plug-in versions that support the shortcut can also run [`rsAiRender`](/en/commands/rsAiRender). You can add a local image, generate results, and browse history in the client. To capture a viewport, connect Rhino and confirm the target document and view first.

## Using the interface

Click the numbers to follow a render from input to filmstrip. Here the towers fill only the left viewport. Capture that view alone if you want them to fill the final image.

<ClientShot file="ai-rendering-en.jpg" alt="AI Rendering with a Rhino view of two towers and the base rendering settings" caption="Check the base image on the left. On the right, select Base, set the aspect ratio and number of images, and enter a prompt." />

## Generate a rendering from a base image

1. Click **Upload Image** in the rendering workspace. To use an open Rhino model, frame it in the desired display mode, then click **Capture View**. Check the base image in the preview before submitting.
2. Start in **Base** mode. Describe the framing you want to keep and what should change. For example, “Keep the building massing and camera angle, replace the concrete with pale stone, and use sunny side lighting.” You can also adapt a prompt from the template library.
3. To guide the style with another image, switch to **Reference** and add it separately. Choose from the aspect ratios, quality settings, and output counts available for the selected model, then click **AI Render**.
4. Open a result in the **Filmstrip** and hold **Compare** to see the original. Click **Use As Base** to keep editing that result. Save the image when you are happy with it, or click **Send to Canvas** to compare options in [Infinite Canvas](./infinite-canvas).

<ClientShot file="ai-inspiration.png" alt="Twin towers with a gold folding screen in the Inspiration workspace" caption="This design study uses the Imagine option to explore how a gold folding screen casts shadows on the facade." />

### Change only part of the image

Choose **Inpaint** and draw a rectangular, elliptical, or freehand selection around the area you want to change. Use the prompt to describe what should happen inside that area. Check the edges and nearby details in the result, and try a smaller selection if needed.

## Common questions

- **The capture shows the wrong view.** Activate the intended Rhino viewport and verify the instance and document selected in the client before capturing again. You can also upload an exported image.
- **How do I refine part of an earlier result?** Open that result in History, choose **Use As Base**, and then mark the area you want to change.
- **Why are some models or quality settings unavailable?** The options depend on your account, service, and selected model. If a request fails, read the task status and message in History before changing its settings.

[Back to client tools](/en/client/)
