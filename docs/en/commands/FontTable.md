# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="FontTable: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/FontTable_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> FontTable

> Module: Grasshopper Components / Text

[← Grasshopper component index](./grasshopper)

**Function**: Read the list of available fonts and distinguish between Chinese and Western fonts.

**Usage**:

1. Find the component under RSTool → Text in Grasshopper.
2. Enable Active and connect the font lists to a Panel to check installed family names. Send a chosen name to Text curve or TextDisplay.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Active | Active | Boolean | True |  | List all fonts |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| ChineseFont | ChineseFont | Text list | Chinese fonts |
| EnglishFont | EnglishFont | Text list | English fonts |
