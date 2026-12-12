---
name: Telegram post-publish allowlist
description: The permitted outbound Telegram message types after publishing.
---

After deployment, System Restarted, watchdog photo alerts, and scoped signal/lifecycle messages for active patterns may be sent to Telegram. Keep unrelated message types muted. Liquidation Cascade primary alerts are limited to fresh, tracker-linked signals; LC lifecycle messages remain shadowed.

**Why:** the owner requested signal delivery for all active patterns while retaining the global mute for unrelated Telegram messages.

**How to apply:** Keep the global mute enabled and grant only tracker-validated exceptions for active-pattern signal/lifecycle events. Primary signal exceptions must reject cancelled/reclassified or stale signals; keep LC lifecycle events muted unless the owner explicitly changes that scope. Watchdog bypass remains limited to photo events keyed `watchdog:`, `watchdog-restart:`, or `watchdog-restart-limit:`.
