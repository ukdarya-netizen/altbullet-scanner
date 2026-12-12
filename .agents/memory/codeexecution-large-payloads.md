---
name: CodeExecution large payloads
description: Prevent duplicate uploads when the durable CodeExecution notebook runs out of memory
---

The durable CodeExecution notebook can exceed its 32 MiB memory limit while uploading a large file. In one observed case, the GitHub commit and verification completed, then the tool reported a memory-capture failure and reset the notebook.

**Why:** Retrying after the tool error without checking GitHub first could create duplicate commits or uploads.

**How to apply:** After a memory-limit error during a write, verify the remote branch and commit in a fresh CodeExecution block before retrying. Minimize retained file contents and temporary copies during large uploads. For GitHub connector downloads, avoid parallel bursts: the proxy throttles around 10 requests per second. Fetch sequentially, verify each file, and write it immediately instead of retaining the whole source set.
