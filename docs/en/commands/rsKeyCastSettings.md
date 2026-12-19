# <span class="rstool-command-icon rstool-command-icon--heading" title="rsKeyCastSettings: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/bd9d6b06-0a7b-5b13-a455-d58a767ddae6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/bd9d6b06-0a7b-5b13-a455-d58a767ddae6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsKeyCastSettings · Keystroke Overlay Settings

> [rsMenu](./rsMenu) → **Assist** → Keystroke Overlay Settings

[← Back to command index](/en/commands/)

**Function**: Adjust shortcut colours, opacity, duration and position for recording.

**Run**: Enter `rsKeyCastSettings` in the Rhino command line (opens a settings window).

## Panel guide

Give modifiers a distinct colour. Start [rsKeyCast](./rsKeyCast) to display keystrokes.

<ClientShot command file="rsKeyCastSettings-en.png" alt="rsKeyCastSettings · Keystroke Overlay Settings" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose colours for the background, text and modifiers.
2. Adjust duration and position. Apply to review and confirm.

## Example output

![rsKeyCastSettings · Button display setting window](../../assets/rsKeyCastSettings/image1.png)
*Button display settings: background color/text color/modifier key color/background transparency/screen dwell time/screen position + 4 buttons (restore default/apply/ok/cancel)*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| background color | BackgroundColor | color | #1C1C1E |  | floating layer background color |
| text color | TextColor | color | #FFFFFF |  | Button text color |
| modifier key color | ModifierColor | color | #5DBCFF |  | Modifier key (Ctrl/Shift, etc.) color |
| background transparency | BackgroundOpacity | integer | 86 | 20-100 | Background opacity percentage, default 86 (0.86) |
| screen time | DisplayDurationSeconds | integer | 6 | 1-30 | The number of seconds the key prompt will stay, default 6 seconds |
| screen position | Position | list | BottomCenter | Top left / Top center / Top right / Left center / Screen center / Right center / Bottom left / Bottom center / Bottom right | Floating layer position, default bottom center (index 7) |

**Output**: Configure and save key display appearance settings

**Notes**: Only display preferences are saved, not typed content.
