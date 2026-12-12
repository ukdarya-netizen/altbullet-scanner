---
name: Large report CSV memory use
description: Avoid Node heap exhaustion when importing large report CSVs.
---

Stream large historical CSVs and project only the columns and rows needed. In this workspace, materializing a 113 MiB metrics CSV as JavaScript row objects exceeded Node's roughly 2 GiB heap before any network request. A global in-memory Set of every time-series row key can also OOM before resumed downloads start; when possible, stream existing partitions and retain only bounded per-symbol/per-market metadata such as maximum timestamps.

**Why:** Parsed strings, arrays, and objects expand far beyond the CSV's on-disk size; a failed import can waste time and lead to repeated external collection. A dedup index with one JS string per historical row has similar expansion even without materializing full records.

**How to apply:** For large report CSVs, stream records and filter by event IDs before allocating objects. For time-series resume jobs, avoid full-history dedup Sets; stream old gzip parts and keep only compact bounded indexes where the data's ordering allows it. Confirm CSVs have no embedded newlines before using a line-oriented parser.
