# <span class="rstool-command-icon rstool-command-icon--heading" title="rsHotboxSettings: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/309b50c9-353f-5060-bbae-259a91413d1e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/309b50c9-353f-5060-bbae-259a91413d1e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsHotboxSettings · Hotbox Settings

> Module: Utilities / System Tools

[← Back to command index](/en/commands/)

**Function**: Configure hotbox shortcuts, activation, appearance and the commands in each profile.

![Earlier layout editor. In 2.0 use Layouts & Commands.](../../assets/rsHotboxSettings/image1.png)
*Earlier layout editor. In 2.0 use Layouts & Commands.*

![Earlier activation settings. In 2.0 use General.](../../assets/rsHotboxSettings/image2.png)
*Earlier activation settings. In 2.0 use General.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsHotboxSettings` in the Rhino command line (opens a settings window).

**Workflow**:

1. Use General to enable listening, record a key and set activation, hold timing and appearance.
2. In Layouts & Commands, select a profile and menu style. Choose a direction slot and assign a command, macro or submenu.
3. Style changes remain drafts. Click Apply before testing in the active viewport. On closing, save, discard or keep editing.

**Parameters**:

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Trigger mode | ActivationMode | list | Tap the modifier key | Tap the modifier key / short press the original function and long press to call out / press and hold the combination key to call out / press the key to call out and overwrite immediately | How to call out the hot box |
| Long press threshold | HoldMilliseconds | integer | 180 | 120-600 | The number of milliseconds for short press/long press mode to be judged as long press |
| Tap the limit | TapMilliseconds | integer | 250 | 120-500 | The number of milliseconds after which tap modifier key mode is considered a tap. |
| appearance theme | ThemeMode | list | Follow the Rhino theme | Follow the Rhino theme / Always Dark / Always Light | Hot box panel color matching |

**Notes**: Keep separate profiles for modeling and drafting. For example, the same direction can open wall tools while modeling and dimensions while drafting.

In Layout and commands, choose horizontal buttons or a vertical drop-down menu. Each of the eight main directions can hold a command, macro or submenu. Select a slot, then search for a command. When editing a submenu, use Add to current submenu. A submenu can hold up to 32 items and one more nested level.

You can import and export profiles. Click Apply to save, then test the result in a Rhino viewport.
