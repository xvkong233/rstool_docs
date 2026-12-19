---
outline: [2, 3]
---

# Client Tools

**The Workspace is your starting point in RSTool 2.0.** Sign in to the desktop app to open tools, return to recent resources and check which Rhino document is connected. New here? See [Install and Connect](/en/commands/installation/).

[Explore the Workspace](#workspace) · [Find resources](#community) · [Use Simple Coin](#simple-coin) · [Browse all tools](#tools)

## Explore the Workspace {#workspace}

Click a number to explore the screen. If the sidebar only shows icons, use the three lines at the top left to expand it. The first icon, a dashboard gauge, takes you back to the Workspace.

<ClientShot file="workbench.png" alt="RSTool Workspace showing navigation, tool shortcuts, design news, the connected Rhino document and recent resources" caption="The example shows an untitled Rhino document. When several models are open, check the document selector at the top right before working on one." />

To compare renderings, open **Infinite Canvas** directly. To place furniture, open the target file in Rhino first, then choose **Model Library**. Look under **Recently used** on the right to find an item you used before.

## Resource community {#community}

Click the compass in the sidebar to open **Resource community**. Find Profile Director styles, dynamic components, models, materials and whiteboard assets, or publish your own resources.

<ClientShot file="resource-community.png" alt="Resource community with Profile Director styles, filters for price and category, and a search field for names and descriptions" caption="Free and paid resources appear together. Green labels mark free items. Orange labels show the price in Simple Coin." />

### Try a railing style in Rhino

1. Select **rsProfileDirector style** and choose the handrail and railing category. Choose **Free** to try a free item, or search for “glass”. If the list is too short, choose **Clear filters** and try again.
2. Open a card to inspect it. Choose **Favorite** to save it under **My resources → Favorites**. For a free resource, choose **Download and install**. For a paid one, choose **Purchase and download** and check the name and price before confirming.
3. Check progress under **Downloads and installations**. Once installed, run `rsProfileDirector` in the target Rhino document and click **Open style library**. Leave the panel open, find the railing under **Downloads and installations** in the client and click **Apply style**. Back in Rhino, select a path, preview the railing and generate it. See [Profile Director Libraries](./profile-director).

## Using Simple Coin {#simple-coin}

**Simple Coin (SC) is the credit you use for paid resources and AI tasks in RSTool.** Click your balance at the top right of the Workspace or select **Simple Coin** in the sidebar to review your account and transactions.

<ClientShot file="simple-coin.png" alt="Personal Simple Coin account showing available and reserved balances, total earned, total spent and transactions" caption="The newest transaction appears first. Click the markers to trace one task from the third row up to the first." />

### How much did one AI task cost?

Read the first three entries from the bottom up. **The actual cost was 0.4548 SC.**

| Step | Transaction | What changed |
| --- | --- | --- |
| 1 | Reservation | The task set aside 5.7344 SC from the available balance. |
| 2 | Task settlement | The task used 0.4548 SC from the reserved amount. The available balance changed by zero at this step because the credits were already reserved. |
| 3 | Reservation released | The remaining 5.2796 SC went back to the available balance. |

Filter by **Spending** to check actual charges. Use **Reservations and releases** to investigate a temporary drop in the available balance. These amounts illustrate one task. Check the settlement entry for the cost of your own task.

### How do I top up?

Click **Top up** at the top right of **Personal account**. Check the account in the browser and follow the instructions there. Return to the client, click **Refresh** and check **Available balance**. If you see a monthly AI budget instead, contact your organization’s administrator to check your allocation.

## Creative tools {#tools}

Choose **All tools** in the Workspace or **Creative tools** in the sidebar. Click **Open tool** on a card to launch it. Follow the links below for illustrated guides.

<ClientShot file="creative-tools.png" alt="The 15 Creative Tools cards with Infinite Canvas on the left of the third row" caption="Infinite Canvas is on the left of the third row. The magnifying glass at the top also opens File Search. Available tools depend on your account." />

### Creation and collaboration

| Tool | What you can do |
| --- | --- |
| [Infinite Canvas](./infinite-canvas) | Compare references and renders, save versions, and invite collaborators. |
| [Image Studio](./image-studio) | Edit layered images and capture Rhino viewports when needed. |
| [Vector Studio](./vector-studio) | Edit SVG files and exchange linework, images, and canvas bounds with Rhino. |
| [Layout Studio (preview)](./layout-studio) | Lay out multi-page presentations with text and images, then export to PDF. |
| [Whiteboard](./whiteboard) | Draw freely, organize references, and collaborate. |
| [Mind Map](./mind-map) | Organize nodes and images, adding Rhino screenshots and linework as needed. |
| [Modeling Companion](./modeling-companion) | Ask questions in a standalone chat or connect a Rhino file to review the model, code, and results. |
| [AI Rendering](./ai-rendering) | Generate images and review their history. Connect to Rhino to use a viewport capture as input. |

### Assets and terrain

| Tool | What you can do |
| --- | --- |
| [Material Library](./material-library) | Browse local materials and textures. Connect to Rhino to import materials or apply them to objects or layers. |
| [Model Library](./model-library) | Browse and favorite local models. Connect to Rhino to place one or multiple instances. |
| [Profile Director Libraries](./profile-director) | Run `rsProfileDirector` in Rhino, click Open style library, choose a style in the client, and generate along a path in Rhino. |
| [Terrain Download](./terrain-download) | Select an area on the map and generate terrain in the connected Rhino document. |

### Documents and viewing

| Tool | What you can do |
| --- | --- |
| [PDF Tools](./pdf-tools) | Read, annotate, and edit PDFs. Reorder pages, compress files, or convert images. |
| [Rhino Quick View](./rhino-quick-view) | Preview local 3D models and CAD drawings, inspect layers, and measure distances. |
| [File Search](./file-search) | Find files by name on local drives or in shared folders. Preview drawings in Rhino Quick View. Requires the personal Full edition. |

If you usually start in Rhino, browse the [command index](/en/commands/) or [look up an older command](/en/commands/v2).
