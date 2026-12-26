import type { Request, RequestHandler } from "express";
import { logger } from "./logger.js";

/**
 * Owner 2026-11-30: security monitor for Bot Health — rejected requests (wrong password / PIN, invalid tokens,
 * bad webhook / trading signatures), brute-force protection for login and the admin PIN, and an owner alert
 * on a spike. In memory only (no schema change): counters start again after every deploy.
 */

export type SecurityEventKind =
  | "login_failed"
  | "login_blocked_user"
  | "pin_failed"
  | "invalid_token"
  | "forbidden"
  | "webhook_bad_secret"
  | "trading_bad_auth"
  | "rate_limited";

type SecurityEvent = {
  at: number;
  kind: SecurityEventKind;
  ip: string;
  path: string;
  email?: string;
};

const MAX_EVENTS = 20_000;
const KEEP_MS = 7 * 86_400_000;
const events: SecurityEvent[] = [];
const startedAt = Date.now();

// Brute-force limits: per IP and, against IP rotation, per account (login) / globally (PIN).
const WINDOW_MS = 15 * 60_000;
const MAX_FAILS_PER_IP = 5;
const MAX_FAILS_PER_EMAIL = 10;
const MAX_PIN_FAILS_GLOBAL = 10;
// Spike = this many rejected auth attempts from one IP within 10 minutes.
const SPIKE_WINDOW_MS = 10 * 60_000;
const SPIKE_FAILS = 10;
const ALERT_COOLDOWN_MS = 60 * 60_000;
const lastAlertAt = new Map<string, number>();

const alertSender: ((text: string) => Promise<boolean>) | null = null;

/** Client IP: the last hop added by the hosting proxy (a client cannot forge it), else the socket. */
export function clientIp(req: Request): string {
  const xff = req.get("x-forwarded-for");
  if (xff) {
    const parts = xff
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length) return parts[parts.length - 1]!;
  }
  return req.socket?.remoteAddress ?? "unknown";
}

function prune(now: number): void {
  while (
    events.length &&
    (events.length > MAX_EVENTS || now - events[0]!.at > KEEP_MS)
  )
    events.shift();
}

function maskEmail(email: string | undefined): string | undefined {
  if (!email) return undefined;
  const [u, d] = email.toLowerCase().trim().split("@");
  if (!u || !d) return undefined;
  return `${u.slice(0, 2)}***@${d}`;
}

function countSince(
  pred: (e: SecurityEvent) => boolean,
  since: number,
): number {
  let n = 0;
  for (let i = events.length - 1; i >= 0; i--) {
    const e = events[i]!;
    if (e.at < since) break;
    if (pred(e)) n++;
  }
  return n;
}

function maybeAlert(key: string, text: string): void {
  const now = Date.now();
  if ((lastAlertAt.get(key) ?? 0) > now - ALERT_COOLDOWN_MS) return;
  lastAlertAt.set(key, now);
  logger.warn({ key }, "Security alert");
  if (alertSender) void alertSender(text).catch(() => false);
}

export function recordSecurityEvent(
  kind: SecurityEventKind,
  req: Request,
  email?: string,
): void {
  const now = Date.now();
  const ip = clientIp(req);
  events.push({
    at: now,
    kind,
    ip,
    path: req.originalUrl.split("?")[0] ?? "",
    email: email?.toLowerCase().trim(),
  });
  prune(now);
  // invalid_token is not counted for alerts: an expired session in the owner's own browser polls with it.
  const authKinds: SecurityEventKind[] = [
    "login_failed",
    "pin_failed",
    "webhook_bad_secret",
    "trading_bad_auth",
    "rate_limited",
  ];
  if (!authKinds.includes(kind)) return;
  const ipFails = countSince(
    (e) => e.ip === ip && authKinds.includes(e.kind),
    now - SPIKE_WINDOW_MS,
  );
  if (ipFails >= SPIKE_FAILS) {
    maybeAlert(
      `ip:${ip}`,
      `🛡 Безопасность CAB: ${ipFails} отклонённых попыток входа за 10 мин с IP ${ip} (последняя: ${kind}, ${req.originalUrl.split("?")[0]}). Подробности — Bot Health.`,
    );
  }
  if (kind === "login_failed" && email) {
    const em = email.toLowerCase().trim();
    const n = countSince(
      (e) => e.kind === "login_failed" && e.email === em,
      now - WINDOW_MS,
    );
    if (n >= MAX_FAILS_PER_EMAIL) {
      maybeAlert(
        `email:${em}`,
        `🛡 Безопасность CAB: ${n} неверных паролей за 15 мин для ${maskEmail(em)} — вход в этот аккаунт закрыт на 15 мин.`,
      );
    }
  }
  if (kind === "pin_failed") {
    const n = countSince((e) => e.kind === "pin_failed", now - WINDOW_MS);
    if (n >= MAX_PIN_FAILS_GLOBAL) {
      maybeAlert(
        "pin",
        `🛡 Безопасность CAB: ${n} неверных PIN админки за 15 мин — вход по PIN закрыт на 15 мин.`,
      );
    }
  }
}

function retryAfterSec(
  pred: (e: SecurityEvent) => boolean,
  limit: number,
  now: number,
): number | null {
  const hits: number[] = [];
  for (let i = events.length - 1; i >= 0; i--) {
    const e = events[i]!;
    if (e.at < now - WINDOW_MS) break;
    if (pred(e)) hits.push(e.at);
  }
  if (hits.length < limit) return null;
  const oldestCounted = hits[limit - 1]!; // hits are newest-first
  return Math.max(1, Math.ceil((oldestCounted + WINDOW_MS - now) / 1000));
}

/** Blocks login / PIN for an IP (or account / the PIN globally) after too many failures in 15 minutes. */
export function bruteForceGuard(kind: "login" | "pin"): RequestHandler {
  return (req, res, next) => {
    if (req.method.toUpperCase() !== "POST") return next();
    const now = Date.now();
    const ip = clientIp(req);
    const failKind: SecurityEventKind =
      kind === "login" ? "login_failed" : "pin_failed";
    let wait = retryAfterSec(
      (e) => e.kind === failKind && e.ip === ip,
      MAX_FAILS_PER_IP,
      now,
    );
    if (wait == null && kind === "login") {
      const em = String(
        (req.body as Record<string, unknown> | undefined)?.email ?? "",
      )
        .toLowerCase()
        .trim();
      if (em)
        wait = retryAfterSec(
          (e) => e.kind === "login_failed" && e.email === em,
          MAX_FAILS_PER_EMAIL,
          now,
        );
    }
    if (wait == null && kind === "pin") {
      wait = retryAfterSec(
        (e) => e.kind === "pin_failed",
        MAX_PIN_FAILS_GLOBAL,
        now,
      );
    }
    if (wait != null) {
      recordSecurityEvent("rate_limited", req);
      res.setHeader("Retry-After", String(wait));
      res.status(429).json({
        error: `Слишком много неверных попыток. Попробуйте через ${Math.ceil(wait / 60)} мин.`,
      });
      return;
    }
    next();
  };
}

/** Records every rejected API request (401 / 403) by kind, after the response is sent. */
export const securityAuditMiddleware: RequestHandler = (req, res, next) => {
  res.on("finish", () => {
    const code = res.statusCode;
    if (code !== 401 && code !== 403) return;
    const path = (req.originalUrl.split("?")[0] ?? "").replace(/\/+$/, "");
    const method = req.method.toUpperCase();
    let kind: SecurityEventKind;
    let email: string | undefined;
    if (method === "POST" && path === "/api/auth/login") {
      kind = code === 401 ? "login_failed" : "login_blocked_user";
      email =
        String(
          (req.body as Record<string, unknown> | undefined)?.email ?? "",
        ) || undefined;
    } else if (method === "POST" && path === "/api/admin/verify-pin")
      kind = "pin_failed";
    else if (path === "/api/telegram/webhook") kind = "webhook_bad_secret";
    else if (path.startsWith("/api/trading/")) kind = "trading_bad_auth";
    else kind = code === 401 ? "invalid_token" : "forbidden";
    recordSecurityEvent(kind, req, email);
  });
  next();
};

const KIND_LABELS: Record<SecurityEventKind, string> = {
  login_failed: "неверный пароль при входе",
  login_blocked_user: "вход заблокированного / неодобренного / истёкшего",
  pin_failed: "неверный PIN админки",
  invalid_token: "недействительный токен",
  forbidden: "нет прав (не владелец)",
  webhook_bad_secret: "вебхук Telegram с неверным секретом",
  trading_bad_auth: "торговые команды без верной подписи",
  rate_limited: "заблокировано защитой от подбора",
};

export type SecurityHealth = {
  level: "ok" | "warn" | "crit";
  reasons: string[];
  sinceStart: string;
  sessionSecretSet: boolean;
  counts24h: Array<{ kind: SecurityEventKind; label: string; count: number }>;
  counts1h: number;
  topIps24h: Array<{
    ip: string;
    count: number;
    lastAt: string;
    kinds: string[];
  }>;
  activeLocks: string[];
  lastEvents: Array<{
    at: string;
    label: string;
    ip: string;
    path: string;
    email?: string;
  }>;
};

export function getSecurityHealth(): SecurityHealth {
  const now = Date.now();
  prune(now);
  const day = events.filter((e) => e.at >= now - 86_400_000);
  const byKind = new Map<SecurityEventKind, number>();
  const byIp = new Map<
    string,
    { count: number; lastAt: number; kinds: Set<SecurityEventKind> }
  >();
  for (const e of day) {
    byKind.set(e.kind, (byKind.get(e.kind) ?? 0) + 1);
    const b = byIp.get(e.ip) ?? { count: 0, lastAt: 0, kinds: new Set() };
    b.count++;
    b.lastAt = Math.max(b.lastAt, e.at);
    b.kinds.add(e.kind);
    byIp.set(e.ip, b);
  }
  const activeLocks: string[] = [];
  const lockIps = new Set<string>();
  for (const e of events)
    if (
      e.at >= now - WINDOW_MS &&
      (e.kind === "login_failed" || e.kind === "pin_failed")
    )
      lockIps.add(`${e.kind}|${e.ip}`);
  for (const k of lockIps) {
    const [kind, ip] = k.split("|") as [SecurityEventKind, string];
    if (
      retryAfterSec(
        (e) => e.kind === kind && e.ip === ip,
        MAX_FAILS_PER_IP,
        now,
      ) != null
    )
      activeLocks.push(
        `${kind === "pin_failed" ? "PIN" : "вход"} закрыт для IP ${ip}`,
      );
  }
  if (
    retryAfterSec((e) => e.kind === "pin_failed", MAX_PIN_FAILS_GLOBAL, now) !=
    null
  )
    activeLocks.push("вход по PIN закрыт для всех (подбор)");
  const emails = new Set(
    events
      .filter(
        (e) => e.kind === "login_failed" && e.email && e.at >= now - WINDOW_MS,
      )
      .map((e) => e.email!),
  );
  for (const em of emails)
    if (
      retryAfterSec(
        (e) => e.kind === "login_failed" && e.email === em,
        MAX_FAILS_PER_EMAIL,
        now,
      ) != null
    )
      activeLocks.push(`вход в аккаунт ${maskEmail(em)} закрыт`);

  const sessionSecretSet = Boolean(process.env["SESSION_SECRET"]?.trim());
  const authFailKinds: SecurityEventKind[] = [
    "login_failed",
    "pin_failed",
    "webhook_bad_secret",
    "trading_bad_auth",
    "rate_limited",
  ];
  const spikeIp = [...new Set(events.map((e) => e.ip))].find(
    (ip) =>
      countSince(
        (e) => e.ip === ip && authFailKinds.includes(e.kind),
        now - SPIKE_WINDOW_MS,
      ) >= SPIKE_FAILS,
  );
  const reasons: string[] = [];
  let level: SecurityHealth["level"] = "ok";
  if (!sessionSecretSet && process.env.NODE_ENV === "production") {
    level = "crit";
    reasons.push(
      "SESSION_SECRET не задан — токены входа подписываются запасным ключом",
    );
  }
  if (spikeIp) {
    level = "crit";
    reasons.push(`всплеск отклонённых попыток с IP ${spikeIp}`);
  }
  if (activeLocks.length) {
    level = "crit";
    reasons.push(...activeLocks);
  }
  const fails24 = day.filter((e) => authFailKinds.includes(e.kind)).length;
  if (level === "ok" && fails24 >= 3) {
    level = "warn";
    reasons.push(`${fails24} отклонённых попыток входа / подписи за 24 ч`);
  }

  return {
    level,
    reasons,
    sinceStart: new Date(startedAt).toISOString(),
    sessionSecretSet,
    counts24h: [...byKind.entries()]
      .map(([kind, count]) => ({ kind, label: KIND_LABELS[kind], count }))
      .sort((a, b) => b.count - a.count),
    counts1h: countSince(() => true, now - 3_600_000),
    topIps24h: [...byIp.entries()]
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 5)
      .map(([ip, b]) => ({
        ip,
        count: b.count,
        lastAt: new Date(b.lastAt).toISOString(),
        kinds: [...b.kinds].map((k) => KIND_LABELS[k]),
      })),
    activeLocks,
    lastEvents: events
      .slice(-10)
      .reverse()
      .map((e) => ({
        at: new Date(e.at).toISOString(),
        label: KIND_LABELS[e.kind],
        ip: e.ip,
        path: e.path,
        email: maskEmail(e.email),
      })),
  };
}
