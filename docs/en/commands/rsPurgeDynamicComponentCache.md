# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPurgeDynamicComponentCache: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3a39e93d-72d3-5765-acfa-4615002de852.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3a39e93d-72d3-5765-acfa-4615002de852.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPurgeDynamicComponentCache · Purge Dynamic Component Cache

> Module: Dynamic Components / Maintenance

[← Back to command index](/en/commands/)

**Function**: The command line reports the number of derived blocks cleaned.

**Run**: Enter `rsPurgeDynamicComponentCache` in the Rhino command line (command-line interaction).

**Workflow**:

1. Enter rsPurgeDynamicComponentCache on the command line to clean up unreferenced derived blocks in dynamic components.
2. Echo "N number of non-referenced dynamic component derived blocks have been cleaned".

**Notes**: Only the reference-free derived block is deleted and component instances that are still in use are not affected. Suitable for slimming down documents after adding and deleting component sizes/variants a lot.

Cleanup protects drafts staged in the current session.
