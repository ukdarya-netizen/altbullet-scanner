# PDB reasons (2026-12-06)

Production read-only SELECT output. No query timed out; queries were not split. Row counts below exclude CSV header rows.

| File | Data rows | Lines in file |
|---|---:|---:|
| q1.csv | 276 | 277 |
| q2.jsonl | 276 | 276 |
| q3.csv | 400 | 401 |

## SQL executed

### q1.csv

```sql
SELECT pattern_key, decision_kind, decision_reason, count(*) AS n, count(DISTINCT symbol) AS symbols, max(decision_at) AS last_at
   FROM pattern_decision_snapshots WHERE decision_at > now() - interval '48 hours'
   GROUP BY 1,2,3 ORDER BY 1, n DESC;
```

### q2.jsonl

```sql
SELECT DISTINCT ON (pattern_key, decision_kind, decision_reason) pattern_key, decision_kind, decision_reason, symbol, decision_at, entry_price, entry_metrics - 'flowSnapshot' AS details
   FROM pattern_decision_snapshots WHERE decision_at > now() - interval '48 hours'
   ORDER BY pattern_key, decision_kind, decision_reason, decision_at DESC;
```

### q3.csv

```sql
SELECT pattern, cycle_number, checked, passed, rejected_at FROM pattern_debug_log WHERE symbol IS NULL ORDER BY cycle_number DESC LIMIT 400;
```
