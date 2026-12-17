# <span class="rstool-command-icon rstool-command-icon--heading" title="rsHotbox: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/309b50c9-353f-5060-bbae-259a91413d1e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/309b50c9-353f-5060-bbae-259a91413d1e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsHotbox · Hotbox

> Module: Utilities / System Tools

[← Back to command index](/en/commands/)

**Function**: Call up the radial command menu around the mouse position in the Rhino active viewport (triggered by tapping Ctrl by default), click/numeric keys to select the corresponding direction slot or sub-ring command and execute it; trigger it again or Esc/right-click to close

![Example from an earlier version. Hover over Mesh to open its submenu. The active profile determines the layout.](../../assets/rsHotbox/image1.png)
*Example from an earlier version. Hover over Mesh to open its submenu. The active profile determines the layout.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsHotbox` in the Rhino command line (command-line interaction).

**Workflow**:

1. By default, tap Ctrl to call out the hotbox (can be changed to other triggering methods in settings)
2. The hot box displays 8 directional slots around the mouse position, and hovering the sub-ring slot automatically expands sub-commands
3. Click the command slot to execute the command; click the center to switch schemes, and when deep into the sub-ring, click the center to return to the previous level.
4. After opening the hot box, you can press numeric keys 1-8 to quickly select commands, press Enter to execute, and Esc to close
5. Run rsHotbox again or press Esc/right mouse button to close the hotbox

**Notes**: Open [rsHotboxSettings](./rsHotboxSettings) to change the trigger key, menu style or profile, and choose whether to cancel the current Rhino command before running a shortcut.
