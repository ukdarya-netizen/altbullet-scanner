---
name: Development stays DB-backed
description: Owner-approved boundary for development server background work and CoinGlass traffic.
---

Do not start or restart the development API workflow by default. It must not perform scans or CoinGlass requests using the shared key; live market workers are production-only.

**Why:** The owner says development is not used for market activity; accidental scans waste requests made with the shared CoinGlass key, while production remains the live trading environment.

**How to apply:** For agent verification, use static/type checks without starting or restarting the dev API. If the owner explicitly asks to start it, first verify scanner, watcher/FastCycle, market warmups, and background CoinGlass jobs are disabled.
