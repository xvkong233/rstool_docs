# <span class="rstool-command-icon rstool-command-icon--heading" title="rsShadowRender: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/bb6649d7-2f7b-55c0-af84-b8970dd5693f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/bb6649d7-2f7b-55c0-af84-b8970dd5693f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsShadowRender · Architectural Render Window

> [rsMenu](./rsMenu) → **Drafting** → Architectural Render Window

[← Back to command index](/en/commands/)

**Function**: Render the current architectural view. Evaluate a white model, tune edges, shadows and contact shading, then save a separate shadow pass if needed.

**Run**: Enter `rsShadowRender` in the Rhino command line (opens a settings window).

## Panel guide

This is the window before rendering. The image appears on the left. Scroll the right panel for architectural style and lighting.

<ClientShot command file="rsShadowRender-en.png" alt="rsShadowRender · Architectural Render Window" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Frame the view before opening the window. The captured camera stays fixed when the Rhino viewport rotates. Run the command again while idle to recapture the view.
2. Check the aspect ratio, edges and lighting at Preview quality first. Leave the environment map blank to use the default.
3. Raise output size and quality for the final render. Stopping keeps the last completed image and current settings. Retry once the current stage finishes.
4. Save the main image. Enable Also save diagnostics for additional layers with unique filenames.

## Example output

![Earlier rendering interface. The sections below describe the 2.0 controls and how to stop a render.](../../assets/rsShadowRender/image1.jpg)
*Earlier rendering interface. The sections below describe the 2.0 controls and how to stop a render.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Quality | Quality | option |  | Preview / Medium / High / Ultra | Use a quick preview before raising final quality. |
| Output size | Output size | option |  | 1K / 2K / 4K / 6K | Choose the resolution for your deliverable. |
| Aspect ratio | Aspect ratio | option |  | Match viewport / 1:1 / 4:3 / 16:9 / 9:16 | Use the viewport ratio or a fixed frame. |
| Edges | Edges | option |  |  | Choose Off, Overlay or Rendered, then adjust line width and the primary outline ratio. |
| Shadow intensity | Shadow intensity | option |  | 0–1 | Control shadow darkness. |
| Shadow softness | Shadow softness | option |  | 0° / 0.25° / 0.5° / 1° / 2° / 4° | A larger angle softens shadow edges. |
| Ambient occlusion | Ambient occlusion | option |  |  | Adjust strength for darkness, radius for reach and quality for detail. |
| Environment | Environment | option |  |  | Load a custom map or return to the default environment. |

**Output**: Render an architectural view using materials, white model shading, edges, shadows and ambient occlusion.

**Notes**: For a massing study, start with a white model and Preview quality. Soften harsh shadows and add a little ambient occlusion for contact at corners and wall bases. For shadow curves or hatches, use [rsShadow](./rsShadow).

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116754558752387&bvid=BV1ymjN6YE9P&cid=39142556947&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · Architectural Rendering Window (Shadow Render) Demonstration Tutorial (Bilibili)"></iframe>
*RsTool · Architectural Rendering Window (Shadow Render) Demonstration Tutorial (Bilibili)*

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116607640670567&bvid=BV1jjLS6zENC&cid=38483397032&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · Architectural Rendering Window (Shadow Render) Supplementary Demonstration (Bilibili)"></iframe>
*RsTool · Architectural Rendering Window (Shadow Render) Supplementary Demonstration (Bilibili)*
