# <span class="rstool-command-icon rstool-command-icon--heading" title="RsAutoEnglish: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/41711bb6-0d15-5111-b563-34cb64f1124c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/41711bb6-0d15-5111-b563-34cb64f1124c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> RsAutoEnglish · Auto English Command

> [rsMenu](./rsMenu) → **Assist** → Auto English Command

[← Back to command index](/en/commands/)

**Function**: Keep English input for Rhino commands and optionally restore the previous input method in text editors.

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `RsAutoEnglish` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsAutoEnglish/example.svg'
</script>

## Worked example

Configure editor switching and application switching separately. One affects text entry, the other leaving Rhino.

<ClientShot command :image-src="viewportImage" file="RsAutoEnglish-en.png" alt="RsAutoEnglish · Auto English Command" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run the command to check current behavior and the startup setting.
2. Toggle activation, restoration on leaving Rhino, text input behavior or automatic startup. Press Enter to exit settings.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Smart English Lock (enabled) | Enable | toggle | false | on/off | Master switch: Keep English input on the command line |
| Cut out recovery | RestoreOnDeactivate | toggle | true | on/off | Restore original input method when switching out of Rhino |
| Input box switching | TextInputFocus | toggle | true | on/off | Restore the original input method when the text input box is focused |
| Auto start | Auto start | option |  |  | Choose whether to enable the feature next time Rhino starts. |

**Output**: Switches the input method in the selected contexts.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116018777167422&bvid=BV1epFezvE4V&cid=35845966752&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · Automatic English Command (Auto English) Demonstration Teaching (Bilibili)"></iframe>
*RsTool · Automatic English Command (Auto English) Demonstration Teaching (Bilibili)*
