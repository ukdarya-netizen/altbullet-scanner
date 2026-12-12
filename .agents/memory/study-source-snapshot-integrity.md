---
name: Study source snapshot integrity
description: Keep offline backtest calculations tied to the requested code revision.
---

**Rule:** When a study is specified by a commit, verify or isolate its full runtime calculation dependency graph; matching the listed entrypoint files alone can leave imported signal logic from the active checkout.

**Why:** A study runner and its listed helpers matched the selected revision while an imported calculation module did not. Running compute with that current-checkout helper would silently change reported metrics; an isolated matching copy avoided modifying the primary workspace.

**How to apply:** Follow imports from the runner into detector and metric modules, compare them with the target commit, and run compute from an isolated tree or temporary overlay if any differ. Do not overwrite unlisted source files in the main checkout just to run a study.
