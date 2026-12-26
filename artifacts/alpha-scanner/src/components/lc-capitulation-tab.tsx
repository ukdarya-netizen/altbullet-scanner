import React from "react";
import { useQuery } from "@tanstack/react-query";
import { RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { TokenChartLink } from "@/components/token-chart-link";
import { rejectReasonText } from "@/lib/reject-reasons";

/**
 * Owner 2026-12-11: the LC tab on the 1H capitulation detection — events waiting for the +2% confirmation, fired,
 * cancelled (−10% first / no +2% in 24 h) and rejected on the candle. Replaces the old 15m watch pool.
 */

type CapEvent = {
  symbol: string;
  signalCandle: number;
  detectedAt: string;
  status: "waiting" | "fired" | "fell_10pct" | "expired" | "rejected";
  reason: string | null;
  signalPrice: number | null;
  triggerPrice: number | null;
  cancelPrice: number | null;
  currentPrice: number | null;
  entryPrice: number | null;
  signalId: number | null;
  closedAt: string | null;
  expiresAt: string;
  metrics: {
    longLiqPctMcap?: number | null;
    drop24Pct?: number | null;
    rangePct?: number | null;
    marketCoinsFlushed?: number | null;
    spotShare?: number | null;
  };
};

async function fetchEvents(hours: number): Promise<CapEvent[]> {
  const token = localStorage.getItem("authToken") ?? "";
  const r = await fetch(`/api/liq-cascade-1h?hours=${hours}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!r.ok) throw new Error(`Капитуляция недоступна (${r.status})`);
  const j = (await r.json()) as { events?: CapEvent[] };
  return Array.isArray(j.events) ? j.events : [];
}

const STATUS: Record<CapEvent["status"], { label: string; cls: string }> = {
  waiting: {
    label: "Ждёт +2%",
    cls: "text-amber-300 border-amber-400/30 bg-amber-400/10",
  },
  fired: {
    label: "Сигнал",
    cls: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
  },
  fell_10pct: {
    label: "Отмена: −10%",
    cls: "text-red-300 border-red-400/30 bg-red-400/10",
  },
  expired: {
    label: "Отмена: 24 ч без +2%",
    cls: "text-muted-foreground border-border/50 bg-muted/20",
  },
  rejected: {
    label: "Не прошла",
    cls: "text-muted-foreground border-border/40 bg-transparent",
  },
};

const fmtTime = (ms: number) =>
  new Date(ms).toLocaleString("ru-RU", {
    timeZone: "Asia/Dubai",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
const fmtPrice = (v: number | null | undefined) =>
  v == null ? "—" : v < 1 ? v.toPrecision(4) : v.toFixed(4);
const fmtNum = (v: number | null | undefined, d = 1, suffix = "%") =>
  v == null ? "—" : `${v.toFixed(d)}${suffix}`;

export default function LcCapitulationTab({
  onSymbolSelect,
  filterQ,
}: {
  onSymbolSelect?: (symbol: string) => void;
  filterQ?: string;
}) {
  const [hours, setHours] = React.useState(48);
  const [showRejected, setShowRejected] = React.useState(false);
  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["liq-cascade-1h", hours],
    queryFn: () => fetchEvents(hours),
    refetchInterval: 60_000,
  });
  const q = (filterQ ?? "").trim().toUpperCase();
  const rows = (data ?? []).filter(
    (e) =>
      (showRejected || e.status !== "rejected") &&
      (!q || e.symbol.toUpperCase().includes(q)),
  );
  const counts = (data ?? []).reduce<Record<string, number>>(
    (acc, e) => ((acc[e.status] = (acc[e.status] ?? 0) + 1), acc),
    {},
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-medium text-orange-300">
          Liquidation Cascade — Каскад ликвидаций · Капитуляция · 1ч
        </span>
        <span className="text-muted-foreground">
          ждут {counts.waiting ?? 0} · сигналов {counts.fired ?? 0} · отмен{" "}
          {(counts.fell_10pct ?? 0) + (counts.expired ?? 0)} · не прошли{" "}
          {counts.rejected ?? 0}
        </span>
        <div className="ml-auto flex items-center gap-2">
          {[24, 48, 168].map((h) => (
            <button
              key={h}
              onClick={() => setHours(h)}
              className={cn(
                "rounded border px-2 py-0.5",
                hours === h
                  ? "border-orange-400/50 text-orange-300"
                  : "border-border/50 text-muted-foreground",
              )}
            >
              {h === 168 ? "7 д" : `${h} ч`}
            </button>
          ))}
          <label className="flex items-center gap-1 text-muted-foreground">
            <input
              type="checkbox"
              checked={showRejected}
              onChange={(e) => setShowRejected(e.target.checked)}
            />
            показать не прошедшие
          </label>
          <button
            onClick={() => refetch()}
            className="rounded border border-border/50 p-1 text-muted-foreground"
            title="Обновить"
          >
            <RefreshCw
              className={cn("h-3 w-3", isFetching && "animate-spin")}
            />
          </button>
        </div>
      </div>
      {error ? (
        <p className="text-xs text-red-400">{(error as Error).message}</p>
      ) : null}
      {isLoading ? (
        <p className="text-xs text-muted-foreground">Загрузка…</p>
      ) : rows.length === 0 ? (
        <p className="text-xs text-muted-foreground">
          За выбранный период событий нет.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-muted-foreground">
              <tr className="border-b border-border/40">
                <th className="px-2 py-1.5 text-left">Монета</th>
                <th className="px-2 py-1.5 text-left">Свеча (Дубай)</th>
                <th className="px-2 py-1.5 text-left">Статус</th>
                <th className="px-2 py-1.5 text-right">Цена сигнала</th>
                <th className="px-2 py-1.5 text-right">+2% вход</th>
                <th className="px-2 py-1.5 text-right">−10% отмена</th>
                <th className="px-2 py-1.5 text-right">Сейчас / вход</th>
                <th className="px-2 py-1.5 text-right">Ликв. лонгов, % капы</th>
                <th className="px-2 py-1.5 text-right">От макс. 24ч</th>
                <th className="px-2 py-1.5 text-right">Свеча</th>
                <th className="px-2 py-1.5 text-right">Монет в выносе</th>
                <th className="px-2 py-1.5 text-right">Доля спота</th>
                <th className="px-2 py-1.5 text-left">Причина</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => {
                const st = STATUS[e.status];
                const toTrigger =
                  e.status === "waiting" && e.currentPrice && e.triggerPrice
                    ? (e.triggerPrice / e.currentPrice - 1) * 100
                    : null;
                return (
                  <tr
                    key={`${e.symbol}:${e.signalCandle}`}
                    className="border-b border-border/20 hover:bg-muted/10"
                  >
                    <td className="px-2 py-1.5">
                      <span onClick={() => onSymbolSelect?.(e.symbol)}>
                        <TokenChartLink symbol={e.symbol} />
                      </span>
                    </td>
                    <td className="px-2 py-1.5 font-mono">
                      {fmtTime(e.signalCandle)}
                    </td>
                    <td className="px-2 py-1.5">
                      <span
                        className={cn(
                          "rounded border px-1.5 py-0.5 text-[10px]",
                          st.cls,
                        )}
                      >
                        {st.label}
                      </span>
                      {e.status === "fired" && e.signalId ? (
                        <span className="ml-1 text-muted-foreground">
                          #{e.signalId}
                        </span>
                      ) : null}
                    </td>
                    <td className="px-2 py-1.5 text-right font-mono">
                      {fmtPrice(e.signalPrice)}
                    </td>
                    <td className="px-2 py-1.5 text-right font-mono">
                      {fmtPrice(e.triggerPrice)}
                    </td>
                    <td className="px-2 py-1.5 text-right font-mono">
                      {fmtPrice(e.cancelPrice)}
                    </td>
                    <td className="px-2 py-1.5 text-right font-mono">
                      {e.status === "fired"
                        ? fmtPrice(e.entryPrice)
                        : fmtPrice(e.currentPrice)}
                      {toTrigger != null ? (
                        <span className="ml-1 text-muted-foreground">
                          (до входа {toTrigger.toFixed(1)}%)
                        </span>
                      ) : null}
                    </td>
                    <td className="px-2 py-1.5 text-right font-mono">
                      {fmtNum(e.metrics.longLiqPctMcap, 3)}
                    </td>
                    <td className="px-2 py-1.5 text-right font-mono">
                      {fmtNum(e.metrics.drop24Pct, 1)}
                    </td>
                    <td className="px-2 py-1.5 text-right font-mono">
                      {fmtNum(e.metrics.rangePct, 1)}
                    </td>
                    <td className="px-2 py-1.5 text-right font-mono">
                      {e.metrics.marketCoinsFlushed ?? "—"}
                    </td>
                    <td className="px-2 py-1.5 text-right font-mono">
                      {e.metrics.spotShare == null
                        ? "—"
                        : `${(e.metrics.spotShare * 100).toFixed(1)}%`}
                    </td>
                    <td className="px-2 py-1.5 text-muted-foreground">
                      {e.status === "rejected" && e.reason
                        ? rejectReasonText(e.reason)
                        : ""}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
