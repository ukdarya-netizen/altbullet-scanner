---
name: Git LFS worktree checkout
description: Handling LFS smudge failures when creating a detached worktree through the Replit GitHub proxy.
---

When creating a detached worktree to commit ordinary files, set `GIT_LFS_SKIP_SMUDGE=1` if checkout fails because the Git LFS endpoint has no protocol configured. Existing LFS-managed files remain pointers and are not modified.

**Why:** The Replit GitHub proxy can omit the LFS endpoint required by a worktree checkout even though the normal repository is usable.

**How to apply:** Skip smudge only when the task does not need the content of LFS-managed files; do not change LFS configuration or stage unrelated pointers.
