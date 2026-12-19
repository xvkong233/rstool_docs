# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWeChatSend: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b527c43f-589c-526e-953e-6962b4538a62.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b527c43f-589c-526e-953e-6962b4538a62.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWeChatSend · WeChat Message Reminder

> [rsMenu](./rsMenu) → **Assist** → WeChat Message Reminder

[← Back to command index](/en/commands/)

**Function**: Schedule a WeChat reminder. WeChat can open at the chosen time for you to review and send the message manually.

**Run**: Enter `rsWeChatSend` in the Rhino command line (opens a settings window).

## Panel guide

The timestamp is illustrative. Exiting Rhino cancels the reminder.

<ClientShot command file="rsWeChatSend-en.png" alt="rsWeChatSend · WeChat Message Reminder" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose a date and time, check the countdown and optionally enable Open WeChat.
2. Click Set reminder. To cancel, reopen the window and choose Cancel reminder.
3. When reminded, check the recipient and content, then send manually.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Reminder time | Reminder time | date and time |  |  | Use the local date, hour, minute and second. |
| Open WeChat | Open WeChat | toggle | Off |  | Open WeChat at the scheduled time. Sending remains manual. |

**Output**: Set a local reminder and optionally open WeChat. Review the conversation and send the message yourself.

**Notes**: Version 2.0 leaves sending to you. The computer and screen stay awake while waiting. Closing Rhino cancels the reminder.
