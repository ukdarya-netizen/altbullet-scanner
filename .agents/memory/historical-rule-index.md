---
name: Historical rule index
description: Pointers to earlier project decisions retained outside the main memory index.
---

- [Whale Futures retired](whale-futures-retired.md) — whale_watch снят с live-скана; история, закрытие открытых позиций и подписи старых сделок сохранены.
- [ТОЛЬКО агрегированные данные — и в анализе](aggregated-data-only-rule.md) — владелица повторяла несколько раз: объём/OI/ликвидации только агрегированные (CoinGlass), никаких BingX-расчётов.
- [Bullish Accumulation decommissioned](bullish-accumulation-decommissioned.md) — BA не active и не dead-cleanup: новые сигналы запрещены, история и закрытие уже открытых позиций сохранены.
- [Balanced Grind retirement](balanced-grind-retirement.md) — BG не создаёт новые сделки; три согласованных нейтральных закрытия относятся только к дашборду, не к Bybit/PnL.
- [Neon Support trading approval](neon-support-trading-approval.md) — Neon больше не эксперимент: relay разрешён, но реальный внешний Bybit receiver требует отдельного обновления и проверки.
- [AltBullet observational analytics](altbullet-observational-analytics.md) — ABNeon теперь только S/R + связи сохранённых индикаторов с исходами; score и новые TP-гипотезы остановлены.
- [ABNeon range provenance](abneon-range-provenance.md) — диапазоны 1H/4H считаются независимо от Pine и только по закрытым свечам; не выдавать их за исходный Auto Range.
- [Auto Range timeframe policy](auto-range-1h-rollout-decision.md) — только 4H Range с двумя 1H закрепами; Resistance/1H не дают новых сделок, история и объёмные метрики сохранены.
- [AltBullet snapshot retry boundary](altbullet-snapshot-retry-boundary.md) — retry-policy проверяется до market fetch и перед записью ready; retry-schema обязательна при старте в dev и prod.
- [Technical Stealth Breakout](technical-stealth-breakout.md) — SB: 4H структура/quiet-zone → закрытый 1H пробой → 30m защита от позднего или сломанного входа.
- [signal_trajectory_log](signal-trajectory-log.md) — траектория каждого сигнала: 15m/30m/1h/2h/4h/8h/24h/48h/72h + 'close' снапшоты; ON CONFLICT DO NOTHING; exhaustive startup reconciliation для gap-fill.
- [Active-pattern analytics whitelist](analytics-active-pattern-whitelist.md) — пользовательские агрегации whitelist’ят действующие паттерны; legacy-история остаётся только для аудита.
- [Health events schema](signal-health-events-deployment.md) — owner-аналитика исходов имеет обязательный schema gate в dev и prod; accuracy SQL + цели ≥55% описаны.
- [Health & outcomes delivery atomicity](health-outcomes-delivery-atomicity.md) — события поддержки и отмены коммитятся с claim+Telegram outbox, не отдельным fire-and-forget INSERT.
- [Health advice evidence policy](health-advice-evidence-policy.md) — «Рассмотри выход» требует два независимых плохих сигнала и приоритетнее «Держи»; неизвестные метрики не считаются.
- [Scanner transport governance](scanner-transport-governance.md) — all scanner-reachable market clients must share cancellation and request governance, not only the primary endpoint.
- [Range scan universe boundary](range-scan-universe-boundary.md) — прогрев истории не равен проверке arm; bounded Range-only обход не расширяет другие live-паттерны.
- [Dashboard auth design](dashboard-auth-design.md) — email+password auth, pending→approved flow, admin PIN for /users; /users NOT behind ProtectedRoute (owner self-approve on first setup).
- [Dashboard API access boundary](dashboard-api-access-boundary.md) — API middleware cannot protect static public files; route-level heartbeat checks must bypass no public allowlist.
- [Scanner member visibility boundary](scanner-member-visibility-boundary.md) — six member columns; per-token status history is an approved exception, owner diagnostics remain gated.
- [Breakout audit tab removed](breakout-audit-member-access.md) — Тех Аудит Пробоев удалён полностью; Range Breakout в сканере виден всем (без причин отказа).
- [Password-reset schema startup](password-reset-schema-startup.md) — reset codes and Telegram account links require the mandatory startup schema gate, not optional maintenance.
- [Dashboard presence semantics](dashboard-presence-semantics.md) — “online” means activity in a visible dashboard session, not unavailable Telegram presence.
- [Telegram bootstrap command resilience](telegram-bootstrap-command-resilience.md) — ID/setup commands must respond before any subscription or database lookup.
- [Prescan trajectory retention](prescan-snapshots-pipeline.md) — missed movers own durable prescan paths; rolling cleanup must not erase them.
