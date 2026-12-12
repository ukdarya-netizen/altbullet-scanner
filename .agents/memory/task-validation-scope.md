---
name: Task validation scope
description: Behavior of assigned-task completion validation when the user limits checks.
---

Assigned-task completion validation can run repository-wide lint, formatting, and tests even when the requested task only authorizes a typecheck or explicitly excludes tests. Those checks may fail in unrelated files after the scoped verification passes.

**Why:** A recent ABNeon code-sync task passed `pnpm typecheck`, but the completion callback additionally ran lint, format, and tests; failures included unrelated existing files and a test compilation error.

**How to apply:** Before completing a narrowly scoped task, review its allowed verification. If the completion callback reports broader checks, do not edit unrelated files or rerun prohibited tests; report the scope mismatch and use the supported skip-validation path only when the task's authorized checks passed.
