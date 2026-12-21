# Stealth Live production export

- Captured: `2026-12-21T13:32:54.937Z`
- Source: production PostgreSQL, read-only `SELECT` queries.
- `stealth_live_minutes` watermark: `2026-12-21T13:31:00Z`; the exported 27,796 rows match the production count at capture.
- `tracked_signals` cohort: `symbol = INIT-USDT`, Dubai dates 2026-12-19 through 2026-12-21 (`detected_at >= 2026-12-18T20:00:00Z` and `< 2026-12-21T20:00:00Z`).
- JSON-valued columns are preserved as JSON in CSV cells. Credential fields and recognized credential patterns are replaced with `[REDACTED]`.
- CSV archives are stored with Git LFS. The repository is public.

## Export files

| File | Rows | SHA-256 |
| --- | ---: | --- |
| [stealth_live_minutes.csv.gz](stealth_live_minutes.csv.gz) | 27,796 | `642762807f7d517dffc1a48cac7e726e8a9c250f3ce8b9e47c0c2e75b27e4ac2` |
| [stealth_live_book_minutes.csv.gz](stealth_live_book_minutes.csv.gz) | 0 | `21c6fc480c69f7de091906c699af4d9a0bb5a293e11efea06717e0f0207445c4` |
| [stealth_live_daily.csv.gz](stealth_live_daily.csv.gz) | 651 | `a85cea4355d58b0dcf2359144113d556388b842e7cb8cc44943b4523d47c61ed` |
| [stealth_live_signals.csv.gz](stealth_live_signals.csv.gz) | 5 | `1aa2f4a267ec4a7418f650e4a5eeff2b896002a868a708b4be9a7985e6598bc9` |
| [tracked_signals_INIT-USDT_2026-12-19_to_21_Dubai.csv.gz](tracked_signals_INIT-USDT_2026-12-19_to_21_Dubai.csv.gz) | 2 | `92b1352dd66c2f5b077e6bf8889495cb12e518d170b68d5ef896ffa47debfb5d` |

## Runtime diagnostic capture

| File | Contents | SHA-256 |
| --- | --- | --- |
| [stealth-restarts-2026-12-21.txt](stealth-restarts-2026-12-21.txt) | 747 unique log entries, 6 delivery rows, API response, deployment excerpts, and 60 metric points | `7c506cb28413761b4413472c1b04ae62bb4145c82fa92a2ca92990bbe432a67e` |

## Production table sizes at capture

Sizes are `pg_total_relation_size` in bytes.

| Table | Rows | Size (bytes) |
| --- | ---: | ---: |
| `stealth_live_minutes` | 27,796 | 17,858,560 |
| `stealth_live_book_minutes` | 0 | 24,576 |
| `stealth_live_daily` | 651 | 147,456 |
| `stealth_live_signals` | 5 | 90,112 |
| `stealth_live_windows` | 0 | 16,384 |
