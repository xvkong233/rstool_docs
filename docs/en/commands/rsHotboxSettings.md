# <span class="rstool-command-icon rstool-command-icon--heading" title="rsHotboxSettings: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/309b50c9-353f-5060-bbae-259a91413d1e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/309b50c9-353f-5060-bbae-259a91413d1e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsHotboxSettings · Hotbox Settings

> [rsMenu](./rsMenu) → **Assist** → Hotbox Settings

[← Back to command index](/en/commands/)

**Function**: Create separate modelling and drafting schemes, arrange commands and choose how to open the menu.

**Run**: Enter `rsHotboxSettings` in the Rhino command line (opens a settings window).

## Panel guide

General controls activation. Layouts and commands determines what appears.

<ClientShot command file="rsHotboxSettings-en.png" alt="rsHotboxSettings · Hotbox Settings" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Use General to enable listening, record a key and set activation, hold timing and appearance.
2. In Layouts & Commands, select a profile and menu style. Choose a direction slot and assign a command, macro or submenu.
3. Style changes remain drafts. Click Apply before testing in the active viewport. On closing, save, discard or keep editing.

## Example output

![Earlier layout editor. In 2.0 use Layouts & Commands.](../../assets/rsHotboxSettings/image1.png)
*Earlier layout editor. In 2.0 use Layouts & Commands.*

![Earlier activation settings. In 2.0 use General.](../../assets/rsHotboxSettings/image2.png)
*Earlier activation settings. In 2.0 use General.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Activation | Activation | Option | Current setting | Tap / Hold / Chord / Immediate / Release | Tap and hold-to-release are different gestures. |
| Long press threshold | HoldMilliseconds | integer | 180 | 120-600 | The number of milliseconds for short press/long press mode to be judged as long press |
| Tap the limit | TapMilliseconds | integer | 250 | 120-500 | The number of milliseconds after which tap modifier key mode is considered a tap. |
| appearance theme | ThemeMode | list | Follow the Rhino theme | Follow the Rhino theme / Always Dark / Always Light | Hot box panel color matching |

**Output**: Configure hotbox shortcuts, activation, appearance and the commands in each profile.

**Notes**: Keep separate profiles for modeling and drafting. For example, the same direction can open wall tools while modeling and dimensions while drafting.

In Layout and commands, choose horizontal buttons or a vertical drop-down menu. Each of the eight main directions can hold a command, macro or submenu. Select a slot, then search for a command. When editing a submenu, use Add to current submenu. A submenu can hold up to 32 items and one more nested level.

You can import and export profiles. Click Apply to save, then test the result in a Rhino viewport.
