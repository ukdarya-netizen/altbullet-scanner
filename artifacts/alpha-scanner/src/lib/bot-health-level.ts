// Owner 2026-11-30: shared by the Bot Health page and the sidebar «!» badge.
export type StatusLevel = "ok" | "warn" | "crit" | "unknown";

export function cgTimeoutLevel(pct: number): StatusLevel {
  if (pct < 10) return "ok";
  if (pct < 30) return "warn";
  return "crit";
}

export function cgP95Level(ms: number): StatusLevel {
  if (ms < 3000) return "ok";
  if (ms < 8000) return "warn";
  return "crit";
}

export function elLagLevel(ms: number): StatusLevel {
  if (ms < 100) return "ok";
  if (ms < 500) return "warn";
  return "crit";
}

// Owner 2026-11-30: Neon from Replit pings 200–300 ms in normal operation — that is not critical.
export function dbPingLevel(ms: number | null | undefined): StatusLevel {
  if (ms == null) return "unknown";
  if (ms < 300) return "ok";
  if (ms < 1000) return "warn";
  return "crit";
}

export function jobLevel(
  intervalMs: number,
  overdueMs: number | null,
): StatusLevel {
  if (overdueMs === null) return "unknown"; // never ran
  if (overdueMs === 0) return "ok";
  if (overdueMs < intervalMs * 0.5) return "warn";
  return "crit";
}

export function deliveryLevel(status: string, queueClass: string): StatusLevel {
  if (queueClass === "historical") return "warn";
  if (status === "ambiguous" || status === "abandoned") return "crit";
  if (status === "retry" || status === "processing") return "warn";
  return "ok";
}

/** Overall level of the whole page (scanner, CoinGlass, DB, active Telegram queue, jobs, security). */
export function computeBotHealthOverall(data: any): StatusLevel {
  if (!data) return "unknown";
  const levels: StatusLevel[] = [];
  const sc = data.scanner;
  const cg = data.cgLatency;
  const jobs = data.jobs ?? {};
  levels.push(sc?.running ? "ok" : "crit");
  if (cg) {
    levels.push(cgTimeoutLevel(cg.timeoutPct));
    levels.push(cgP95Level(cg.p95Ms));
    levels.push(elLagLevel(cg.elLagP95Ms));
  }
  levels.push(data.db?.ok ? dbPingLevel(data.db.pingMs) : "crit");
  // Owner 2026-11-30: archived deliveries are history, not a current problem — they do not colour the status.
  (data.telegramDeliveries ?? []).forEach((delivery: any) => {
    if (delivery.queueClass === "historical") return;
    levels.push(deliveryLevel(delivery.status, delivery.queueClass));
  });
  Object.values(jobs).forEach((j: any) => {
    if (j?.lastRunAt !== null && j?.lastRunAt !== undefined)
      levels.push(jobLevel(j.intervalMs, j.overdueMs));
  });
  if (data.security?.level) levels.push(data.security.level as StatusLevel);
  return levels.includes("crit")
    ? "crit"
    : levels.includes("warn")
      ? "warn"
      : "ok";
}
