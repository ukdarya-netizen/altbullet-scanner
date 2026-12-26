import React, { useEffect, useState, useCallback } from "react";
import { RefreshCw, ChevronDown, ChevronRight } from "lucide-react";
import { rejectReason } from "@/lib/reject-reasons";
import { rejectDetails, DECISION_KIND_RU } from "@/lib/reject-details";
import { getPatternTgLabel } from "@/lib/pattern-labels";

interface LiveReason {
  code: string;
  prefix: boolean;
  kind: "rejected" | "deferred" | "watching" | "info";
  n: number;
  symbols: number | null;
  lastAt: string | null;
  variants: Record<string, number>;
  note: string | null;
}
interface LiveStage {
  title: string;
  reasons: LiveReason[];
}
interface LivePattern {
  pattern: string;
  rule: string;
  fired: { n: number; symbols: number };
  stages: LiveStage[];
  unknown: {
    pattern: string;
    reason: string;
    kind: string;
    n: number;
    symbols: number;
    lastAt: string | null;
  }[];
}
interface LiveResponse {
  hours: number;
  serverStartedAt: string;
  patterns: LivePattern[];
}

const API_BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

function fmt(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

interface RejectedToken {
  symbol: string;
  pattern: string;
  reason: string;
  cycle_at: string;
  price24h: number | null;
  entryPrice: number | null;
  nowPct: number | null;
  peakPct: number | null;
  troughPct: number | null;
  candles: number;
  decisionKind?: string | null;
  details?: Record<string, unknown> | null;
}

function RejectedTokenRow({
  t,
  pattern,
}: {
  t: RejectedToken;
  pattern?: string;
}) {
  const [open, setOpen] = useState(false);
  const items = rejectDetails(t.details);
  const kind = t.decisionKind
    ? (DECISION_KIND_RU[t.decisionKind] ?? t.decisionKind)
    : null;
  return (
    <div className="border-b border-zinc-900/60">
      <div
        className={`flex items-center gap-2 text-[11px] font-mono ${items.length ? "cursor-pointer hover:bg-zinc-900/60" : ""}`}
        onClick={() => items.length && setOpen((o) => !o)}
      >
        <span className="w-3 text-zinc-600 shrink-0">
          {items.length ? (open ? "▾" : "▸") : ""}
        </span>
        <span className="w-24 truncate text-foreground/80" title={t.symbol}>
          {t.symbol.replace(/-?USDT$/, "")}
        </span>
        {!pattern && (
          <span className="w-28 truncate text-zinc-500" title={t.pattern}>
            {getPatternTgLabel(t.pattern) ?? t.pattern}
          </span>
        )}
        <span
          className={`flex-1 min-w-0 truncate ${t.decisionKind === "deferred" ? "text-amber-400/80" : "text-red-400/80"}`}
          title={rejectReason(t.reason).title}
        >
          {kind && <span className="text-zinc-500">[{kind}] </span>}
          {rejectReason(t.reason).text}
        </span>
        <span className="w-14 text-right shrink-0">
          {pctCell(t.nowPct, "Цена сейчас к цене в момент отказа")}
        </span>
        <span className="w-14 text-right shrink-0">
          {pctCell(
            t.peakPct,
            `Максимум после отказа (${t.candles} свечей 15м)`,
          )}
        </span>
        <span className="w-14 text-right shrink-0">
          {pctCell(
            t.troughPct,
            `Минимум после отказа (${t.candles} свечей 15м)`,
          )}
        </span>
        <span className="text-zinc-600 shrink-0">
          {new Date(t.cycle_at).toLocaleTimeString("ru-RU", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
      {open && (
        <div className="pl-5 pr-1 pb-1.5 pt-0.5 text-[10.5px] font-mono">
          <div className="text-zinc-500 mb-0.5 break-all">код: {t.reason}</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5">
            {items.map((d, i) => (
              <div key={i} className="flex gap-1.5 min-w-0">
                <span className="text-zinc-500 shrink-0">{d.label}:</span>
                <span className="text-zinc-200 break-all">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function pctCell(v: number | null, title: string) {
  if (v === null) return <span className="text-zinc-700">—</span>;
  return (
    <span
      title={title}
      className={v >= 0 ? "text-green-400/90" : "text-red-400/90"}
    >
      {v >= 0 ? "+" : ""}
      {v.toFixed(1)}%
    </span>
  );
}

function RejectedTokensList({
  pattern,
  symbol,
  reason,
  prefix,
  hours = 24,
}: {
  pattern?: string;
  symbol?: string;
  reason?: string;
  prefix?: boolean;
  hours?: number;
}) {
  const [rows, setRows] = useState<RejectedToken[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    const ctrl = new AbortController();
    const qs = new URLSearchParams({ hours: String(Math.min(hours, 72)) });
    if (pattern) qs.set("pattern", pattern);
    if (symbol) qs.set("symbol", symbol);
    if (reason) qs.set("reason", reason);
    if (prefix) qs.set("prefix", "1");
    setRows(null);
    setErr(null);
    fetch(`${API_BASE}/api/scanner/pattern-debug/rejected-tokens?${qs}`, {
      signal: ctrl.signal,
      headers: {
        Authorization: `Bearer ${localStorage.getItem("authToken") ?? ""}`,
      },
    })
      .then(async (r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const j = (await r.json()) as { rows: RejectedToken[] };
        setRows(j.rows);
      })
      .catch((e) => {
        if (!ctrl.signal.aborted) setErr(String(e));
      });
    return () => ctrl.abort();
  }, [pattern, symbol, reason, prefix, hours]);

  if (err) return <p className="text-xs text-red-400">{err}</p>;
  if (!rows) return <p className="text-xs text-zinc-600">Загрузка...</p>;
  if (rows.length === 0)
    return (
      <p className="text-xs text-zinc-600 italic">
        нет отклонённых токенов за {Math.min(hours, 72)}ч
      </p>
    );
  return (
    <div className="space-y-0.5 max-h-[32rem] overflow-y-auto">
      <div className="flex items-center gap-2 text-[10px] text-zinc-600 font-mono">
        <span className="w-3" />
        <span className="w-24">токен</span>
        {!pattern && <span className="w-28">паттерн</span>}
        <span className="flex-1">причина</span>
        <span className="w-14 text-right">сейчас</span>
        <span className="w-14 text-right">макс</span>
        <span className="w-14 text-right">мин</span>
        <span className="w-10 text-right">время</span>
      </div>
      {rows.map((t) => (
        <RejectedTokenRow
          key={`${t.symbol}|${t.pattern}`}
          t={t}
          pattern={pattern}
        />
      ))}
    </div>
  );
}

const KIND_TAG: Record<string, { text: string; cls: string }> = {
  deferred: { text: "ждёт", cls: "text-amber-400/80 border-amber-500/30" },
  watching: { text: "наблюдение", cls: "text-sky-400/80 border-sky-500/30" },
  info: { text: "отсев", cls: "text-zinc-400 border-zinc-600/40" },
};

function ReasonRow({
  pattern,
  r,
  max,
  hours,
}: {
  pattern: string;
  r: LiveReason;
  max: number;
  hours: number;
}) {
  const [open, setOpen] = useState(false);
  const label = rejectReason(r.code);
  const tag = KIND_TAG[r.kind];
  const clickable = r.n > 0 && r.code !== "ib_seq_price_not_qualified";
  const variants = Object.entries(r.variants).sort((a, b) => b[1] - a[1]);
  return (
    <div>
      <div
        className={`flex items-center gap-2 text-xs py-0.5 ${clickable ? "cursor-pointer hover:bg-zinc-900/60" : ""} ${r.n === 0 ? "opacity-45" : ""}`}
        onClick={() => clickable && setOpen((o) => !o)}
        title={`${label.title}\nкод: ${r.code}${r.prefix ? "…" : ""}`}
      >
        <span className="w-3 text-zinc-600 shrink-0">
          {clickable ? (open ? "▾" : "▸") : ""}
        </span>
        <span className="flex-1 min-w-0 text-muted-foreground">
          {tag && (
            <span
              className={`mr-1.5 text-[9px] px-1 py-px rounded border ${tag.cls}`}
            >
              {tag.text}
            </span>
          )}
          {label.text}
        </span>
        <div className="w-24 h-1 bg-zinc-800 rounded-full overflow-hidden shrink-0 hidden sm:block">
          <div
            className={`h-full rounded-full ${r.kind === "deferred" ? "bg-amber-500/50" : r.kind === "watching" ? "bg-sky-500/50" : "bg-red-600/50"}`}
            style={{
              width: `${max > 0 ? Math.max(r.n > 0 ? 2 : 0, (r.n / max) * 100) : 0}%`,
            }}
          />
        </div>
        <span
          className="w-14 text-right font-mono text-zinc-300 shrink-0"
          title="раз (записей)"
        >
          {fmt(r.n)}
        </span>
        <span
          className="w-16 text-right font-mono text-zinc-500 shrink-0"
          title="монет"
        >
          {r.symbols == null ? "" : `${fmt(r.symbols)} мон.`}
        </span>
      </div>
      {r.note && <div className="pl-5 text-[10px] text-zinc-600">{r.note}</div>}
      {open && (
        <div className="pl-5 pb-2 pt-1 space-y-1">
          {variants.length > 0 && (
            <div className="text-[10px] font-mono space-y-0.5">
              {variants.map(([v, n]) => (
                <div key={v} className="flex gap-2">
                  <span className="flex-1 text-zinc-500">
                    {rejectReason(v).text}
                  </span>
                  <span className="text-zinc-400">{fmt(n)}</span>
                </div>
              ))}
            </div>
          )}
          <RejectedTokensList
            pattern={pattern}
            reason={r.code}
            prefix={r.prefix}
            hours={hours}
          />
        </div>
      )}
    </div>
  );
}

function LivePatternCard({ p, hours }: { p: LivePattern; hours: number }) {
  const [open, setOpen] = useState(true);
  const [showTokens, setShowTokens] = useState(false);
  const label = getPatternTgLabel(p.pattern) ?? p.pattern;
  const all = p.stages.flatMap((s) => s.reasons);
  const max = Math.max(
    0,
    ...all.filter((r) => r.kind !== "info").map((r) => r.n),
  );
  const rejected = all
    .filter((r) => r.kind === "rejected")
    .reduce((a, r) => a + r.n, 0);
  return (
    <div className="border border-border/40 rounded-lg bg-card overflow-hidden">
      <button
        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-accent/20 transition-colors text-left"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? (
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
        ) : (
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
        )}
        <span
          className="flex-1 min-w-0 text-sm font-mono text-foreground/90 truncate"
          title={p.pattern}
        >
          {label}
        </span>
        <span className="text-xs text-zinc-500 shrink-0">
          {fmt(rejected)} отказов
        </span>
        <span
          className={`text-xs font-mono shrink-0 ${p.fired.n > 0 ? "text-green-400" : "text-zinc-600"}`}
        >
          {p.fired.n} сигн.
        </span>
      </button>
      {open && (
        <div className="px-4 pb-3 pt-1 border-t border-border/30 space-y-2.5">
          <p className="text-[11px] text-zinc-500 leading-snug">{p.rule}</p>
          {p.stages.map((st) => (
            <div key={st.title}>
              <p className="text-[10px] uppercase tracking-wide text-zinc-500 mb-0.5">
                {st.title}
              </p>
              {st.reasons.map((r) => (
                <ReasonRow
                  key={r.code}
                  pattern={p.pattern}
                  r={r}
                  max={max}
                  hours={hours}
                />
              ))}
            </div>
          ))}
          {p.unknown.length > 0 && (
            <div className="border border-amber-700/40 rounded p-2">
              <p className="text-[10px] text-amber-400/90 mb-1">
                Причины, которых нет в справочнике текущих правил (записаны
                после перезапуска сервера) — сообщи о них:
              </p>
              {p.unknown.map((u) => (
                <div
                  key={`${u.reason}|${u.kind}`}
                  className="flex gap-2 text-[11px] font-mono"
                >
                  <span className="flex-1 text-zinc-400 break-all">
                    {rejectReason(u.reason).text}{" "}
                    <span className="text-zinc-600">({u.reason})</span>
                  </span>
                  <span className="text-zinc-300">{fmt(u.n)}</span>
                </div>
              ))}
            </div>
          )}
          <button
            className="text-xs text-sky-400 hover:underline"
            onClick={() => setShowTokens((s) => !s)}
          >
            {showTokens
              ? "Скрыть токены"
              : `Все отклонённые токены (${Math.min(hours, 72)}ч)`}
          </button>
          {showTokens && (
            <RejectedTokensList pattern={p.pattern} hours={hours} />
          )}
        </div>
      )}
    </div>
  );
}

export default function PatternDebug() {
  const [data, setData] = useState<LiveResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hours, setHours] = useState(24);
  const [tokenQuery, setTokenQuery] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const r = await fetch(
        `${API_BASE}/api/scanner/pattern-debug/live?hours=${hours}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("authToken") ?? ""}`,
          },
        },
      );
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      setData((await r.json()) as LiveResponse);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }, [hours]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="border-b border-border/50 px-5 py-3 shrink-0">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h1 className="text-sm font-semibold text-foreground">
              PDB — причины отказов
            </h1>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Только работающие паттерны и только причины их текущих правил ·
              клик по причине — монеты и точные значения
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <select
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="bg-zinc-900 border border-border/40 rounded text-xs text-foreground px-2 py-1"
            >
              {[6, 24, 72, 168].map((n) => (
                <option key={n} value={n}>
                  {n < 168 ? `${n} ч` : "7 дней"}
                </option>
              ))}
            </select>
            <button
              onClick={() => void load()}
              disabled={loading}
              className="flex items-center gap-1.5 text-xs bg-zinc-800 hover:bg-zinc-700 border border-border/40 rounded px-3 py-1.5 transition-colors disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3 h-3 ${loading ? "animate-spin" : ""}`}
              />
              Обновить
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
        {error && (
          <div className="text-red-400 text-sm bg-red-900/20 rounded p-3 border border-red-800/40">
            {error}
          </div>
        )}
        {loading && !data && (
          <div className="flex items-center justify-center mt-12 gap-2 text-muted-foreground text-sm">
            <RefreshCw className="w-4 h-4 animate-spin" />
            Загрузка...
          </div>
        )}

        <div className="border border-border/30 rounded-lg p-3">
          <p className="text-[10px] text-zinc-500 mb-2 font-medium uppercase tracking-wide">
            Поиск токена · последняя причина по каждому паттерну ·{" "}
            {Math.min(hours, 72)}ч
          </p>
          <input
            type="text"
            placeholder="Тикер, например ZZZ"
            value={tokenQuery}
            onChange={(e) => setTokenQuery(e.target.value)}
            className="bg-zinc-900 border border-border/40 rounded text-xs text-foreground px-2 py-1 mb-2 w-48"
          />
          {tokenQuery.trim().length >= 2 && (
            <RejectedTokensList symbol={tokenQuery.trim()} hours={hours} />
          )}
        </div>

        {data?.patterns.map((p) => (
          <LivePatternCard key={p.pattern} p={p} hours={hours} />
        ))}
      </div>
    </div>
  );
}
