# Modeling Companion

Open **Creative Tools → Modeling Companion** in the desktop client. Use a standalone chat for modeling questions. Connect Rhino to inspect a model, read a selection, or run code.

## Start a conversation

1. Click **New chat** on the left. In **Workspace** above the input, choose a standalone chat or a connected model. For Grasshopper tasks, select the corresponding Grasshopper workspace.
2. Type a question. Enter `/` for commands or `@` for references. Search **Reference libraries** or select a **Workspace folder** for this request.
3. To resume a task, search by file or chat name under **Conversations**. Check the linked file above the conversation before running a modeling action.

## Using the interface

Try asking “How can I turn these curves into closed outlines?” Standalone chat is enough for general advice. To check the curves you selected, click the Workspace marker to see how to link the model.

<ClientShot file="modeling-companion-en.jpg" alt="A standalone Modeling Companion chat with workspace and task mode selectors" caption="The example shows a standalone chat. Switch the workspace or task mode above the input, and find earlier chats by file on the left." />

In Rhino, run [`rsModelingCompanion`](/en/commands/rsModelingCompanion) to open the tool or [`rsModelingCompanionSettings`](/en/commands/rsModelingCompanionSettings) to open settings.

## Choose a conversation mode

| Mode | When to use it |
| --- | --- |
| Chat | Ask Rhino questions, analyze reference materials, or work out the next modeling step. |
| Code | Generate editable modeling code. Choose **Review generated code** to check the target file, selection, and expected changes before running it. |
| Agent | Let Modeling Companion inspect the linked model and work through a task in steps. Review actions that need confirmation and check their results in the conversation. |
| Auto | Let the tool choose among chat, code, and agent based on your request. |

Describe the objects and the result you want. For example, ask how to turn your selected curves into closed outlines. If the question depends on the selection or current view, click **Selection** or **Capture** before sending it. You can also attach a local image or document for the conversation to use as reference.

## Common questions

- **Why are Capture and Selection unavailable?** Check that the linked file is open and active in Rhino, then switch or reconnect as prompted.
- **Can I continue after switching models?** Find the chat for that model under **Conversations**, or create a chat for the current document. Each conversation keeps its own linked file.
- **What if an action has no result yet?** Check the execution status in the conversation and inspect the linked Rhino file before deciding whether to continue.

[Back to client tools](/en/client/)
