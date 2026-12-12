---
name: Environment and deployment rules
description: Index of non-obvious build, development/production and publishing constraints
---

Read the relevant topic before changing schema, generated code, publishing or production-data workflows:

- [Composite declarations](composite-lib-declarations-rebuild.md) — rebuild library declarations after codegen or export changes.
- [Dev vs prod data](dev-prod-split-brain.md) — verify data provenance rather than assuming cohorts match.
- [New table DDL](new-table-dev-prod-ddl.md) — production startup DDL does not initialize the development database.
- [Production data fixes](prod-data-fix-as-code.md) — corrections must ship as idempotent startup code.
- [Dist rebuild](dist-rebuild-before-deploy.md) — published bundles may stay stale after source-only changes.
- [Development schema parity](development-schema-parity.md) — align dev schema safely before runtime tests.
- [Deployment target verification](deployment-target-verification.md) — config alone does not prove the live target.
- [Runtime sequences](publish-runtime-sequence-ownership.md) — sequences must exist in declared and dev schema.
- [Partial unique indexes](publish-partial-unique-indexes.md) — validate old production duplicates first.
- [Runtime DDL drift](publish-runtime-ddl-drift.md) — dev-only checks and prod-only tables affect publish.
- [Production SQL validation](production-sql-result-validation.md) — transaction success without a result is not evidence.
- [Drizzle arrays](drizzle-sql-array-interpolation.md) — interpolated JS arrays are tuples, not PostgreSQL arrays.
- [Impure helper lifetime](codeexecution-impure-helper-lifetime.md) — define and invoke network helpers in one execution cell.
- For detached Git worktrees with Git LFS files, set `GIT_LFS_SKIP_SMUDGE=1` during worktree checkout, then add the authenticated GitHub remote before LFS operations; otherwise checkout can fail with an empty LFS endpoint.
- A same-named local branch may not descend from `github/<branch>`; for report-only pushes, use a sparse worktree based on fetched GitHub HEAD and stage only the requested report path. Never force-push the stale workspace branch.

**Why:** Build and data environments differ in ways that have caused false confidence about code and production state; detached worktrees also lack the GitHub remote needed to resolve an LFS endpoint. Replit's local branch history can be separate from the live GitHub branch, so pushing it directly risks replacing unrelated history.

**How to apply:** Consult the specific topic before asserting runtime parity, changing production schema or relying on generated artifacts. For temporary worktrees with LFS objects, skip smudge during checkout, configure the authenticated remote, and let the normal push transfer newly staged LFS objects. Check ancestry before pushing; if histories diverge, create the report commit from the fetched remote HEAD and push without force.