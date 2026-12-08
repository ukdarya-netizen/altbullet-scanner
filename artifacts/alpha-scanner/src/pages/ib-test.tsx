import { Fragment, useEffect, useMemo, useState } from "react";

// Owner 2026-12-08: IB test detection (30m, 3 bright, last any) — shadow only: no Telegram, no trading. Owner only.

type Row = {
  id: number;
  symbol: string;
  candle_at: string;
  detected_at: string;
  colours: string | null;
  bodies: number[] | null;
  entry_price: number;
  live_same_candle: boolean;
  status: "open" | "done";
  outcome: string | null;
  pnl_pct: number | null;
  good: boolean | null;
  peak_pct: number | null;
  peak_at: string | null;
  min_before_peak_pct: number | null;
  last_price: number | null;
  live_signal_id: number | null;
  live_detected_at: string | null;
  live_entry_price: number | null;
  live_source: string | null;
  wi: number | null;
  snf1h: number | null;
  oi1h: number | null;
  funding: number | null;
  fut_taker: number | null;
  spot_taker: number | null;
};
type Resp = { label: string; version: string; rows: Row[] };

const M30 = 30 * 60_000;
const dubai = (iso: string | number | null) =>
  iso == null
    ? "—"
    : new Date(iso).toLocaleString("ru-RU", {
        timeZone: "Asia/Dubai",
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
const pct = (v: number | null | undefined, d = 1) => (v == null || !Number.isFinite(Number(v)) ? "—" : `${Number(v) > 0 ? "+" : ""}${Number(v).toFixed(d)}%`);
const tone = (v: number | null | undefined) => (v == null ? "" : Number(v) > 0 ? "text-emerald-400" : Number(v) < 0 ? "text-red-400" : "");
const num = (v: number | null | undefined, d = 1) => (v == null || !Number.isFinite(Number(v)) ? "—" : Number(v).toFixed(d));
const liveTf = (s: string | null) => (s?.includes("30m") ? "30м" : s?.includes("1h") ? "1ч" : s ?? "");

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded border border-border p-2">
      <div className="text-muted-foreground">{label}</div>
      <div className="font-mono text-sm">{value}</div>
    </div>
  );
}

export default function IbTest() {
  const [data, setData] = useState<Resp | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [detail, setDetail] = useState<Record<number, unknown>>({});

  useEffect(() => {
    let alive = true;
    fetch(`/api/ib-shadow?limit=10000`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((j: Resp) => alive && setData(j))
      .catch((e) => alive && setErr(String(e)));
    return () => {
      alive = false;
    };
  }, []);

  const rows = data?.rows ?? [];
  const s = useMemo(() => {
    const done = rows.filter((r) => r.status === "done");
    const by = (o: string) => done.filter((r) => r.outcome === o).length;
    const linked = rows.filter((r) => r.live_detected_at);
    const leads = linked.map((r) => (new Date(r.live_detected_at!).getTime() - (new Date(r.candle_at).getTime() + M30)) / 60_000);
    return {
      n: rows.length,
      done: done.length,
      good: done.filter((r) => r.good).length,
      stop: by("стоп −10%"),
      be: by("core + Б/У"),
      trail: by("core + трейлинг"),
      timeout: by("таймаут 5д"),
      sum: done.reduce((a, r) => a + (Number(r.pnl_pct) || 0), 0),
      linked: linked.length,
      leadMin: leads.length ? Math.min(...leads) : null,
      leadMax: leads.length ? Math.max(...leads) : null,
    };
  }, [rows]);
  const share = (k: number) => (s.done ? `${k} (${Math.round((k / s.done) * 100)}%)` : "—");

  const toggle = (id: number) => {
    setOpen(open === id ? null : id);
    if (detail[id] === undefined) {
      fetch(`/api/ib-shadow/${id}`)
        .then((r) => r.json())
        .then((j) => setDetail((d) => ({ ...d, [id]: j })))
        .catch(() => null);
    }
  };

  return (
    <div className="space-y-4 p-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-lg font-semibold">Impulse Buy — тестовая детекция</h1>
          <span className="rounded border border-amber-500/60 px-2 py-0.5 text-[11px] text-amber-400">ТЕСТ · в Telegram не уходит</span>
        </div>
        <p className="text-xs text-muted-foreground">
          {data?.label ?? "30м · 3 яркие зелёные, последняя любая"}: тело последней 2–5%, одна запись на монету за 72 часа. Живой IB
          (1ч и 30м с белой последней) работает как обычно; его сигнал по той же монете в течение 12 часов показан рядом. Выходы как у
          IB: стоп −10%, на +10% фиксация 50% и Б/У, трейлинг с +20% на 20 п.п., максимум 5 дней. Время — Дубай.
        </p>
      </div>

      {err && <div className="text-xs text-red-400">Ошибка загрузки: {err}</div>}

      <div className="grid grid-cols-2 gap-2 text-xs md:grid-cols-5">
        <Stat label="Записей / закрыто" value={`${s.n} / ${s.done}`} />
        <Stat label="Хороших (core + выше Б/У)" value={share(s.good)} />
        <Stat label="Стоп −10%" value={share(s.stop)} />
        <Stat label="Core + Б/У" value={share(s.be)} />
        <Stat label="Core + трейлинг" value={share(s.trail)} />
        <Stat label="Таймаут 5д" value={share(s.timeout)} />
        <Stat label="Сумма итогов закрытых" value={pct(s.sum)} />
        <Stat label="Средний итог" value={pct(s.done ? s.sum / s.done : null, 2)} />
        <Stat label="Потом вышел живой IB" value={String(s.linked)} />
        <Stat
          label="Опережение живого, мин"
          value={s.leadMin == null ? "—" : `${Math.round(s.leadMin)} … ${Math.round(s.leadMax!)}`}
        />
      </div>

      <div className="overflow-x-auto rounded border border-border">
        <table className="w-full whitespace-nowrap text-xs">
          <thead className="bg-muted/30 text-muted-foreground">
            <tr>
              <th className="px-2 py-1 text-left">Монета</th>
              <th className="px-2 py-1 text-left">Вход (закрытие 30м)</th>
              <th className="px-2 py-1 text-left">Цвета</th>
              <th className="px-2 py-1 text-right">Тела %</th>
              <th className="px-2 py-1 text-right">Вход</th>
              <th className="px-2 py-1 text-left">Исход</th>
              <th className="px-2 py-1 text-right">Итог</th>
              <th className="px-2 py-1 text-right">Пик</th>
              <th className="px-2 py-1 text-right">Мин. до пика</th>
              <th className="px-2 py-1 text-left">Живой IB</th>
              <th className="px-2 py-1 text-right">WI</th>
              <th className="px-2 py-1 text-right">SNF 1ч</th>
              <th className="px-2 py-1 text-right">OI 1ч</th>
              <th className="px-2 py-1 text-right">Тейкеры свечи фьюч / спот</th>
              <th className="px-2 py-1 text-right">FR</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const entryAt = new Date(r.candle_at).getTime() + M30;
              const lead = r.live_detected_at ? Math.round((new Date(r.live_detected_at).getTime() - entryAt) / 60_000) : null;
              const cur = r.status === "open" && r.last_price ? (r.last_price / r.entry_price - 1) * 100 : null;
              return (
                <Fragment key={r.id}>
                  <tr className="cursor-pointer border-t border-border/40 hover:bg-muted/20" onClick={() => toggle(r.id)}>
                    <td className="px-2 py-1 font-medium">
                      {r.symbol.replace("-USDT", "")} <span className="text-[10px] text-amber-400">ТЕСТ</span>
                    </td>
                    <td className="px-2 py-1">{dubai(entryAt)}</td>
                    <td className="px-2 py-1 font-mono">{r.colours ?? "—"}</td>
                    <td className="px-2 py-1 text-right font-mono">{(r.bodies ?? []).map((b) => num(b)).join(" / ")}</td>
                    <td className="px-2 py-1 text-right font-mono">{r.entry_price}</td>
                    <td className="px-2 py-1">{r.status === "open" ? `открыта · сейчас ${pct(cur)}` : r.outcome}</td>
                    <td className={`px-2 py-1 text-right font-mono ${tone(r.pnl_pct)}`}>{pct(r.pnl_pct, 2)}</td>
                    <td className="px-2 py-1 text-right font-mono">{pct(r.peak_pct)}</td>
                    <td className="px-2 py-1 text-right font-mono">{pct(r.min_before_peak_pct)}</td>
                    <td className="px-2 py-1">
                      {r.live_same_candle
                        ? "30м белая — та же свеча"
                        : r.live_detected_at
                          ? `${liveTf(r.live_source)} ${dubai(r.live_detected_at)} · через ${lead} мин · ${r.live_entry_price} (${pct(
                              r.live_entry_price ? (r.live_entry_price / r.entry_price - 1) * 100 : null,
                            )})`
                          : "—"}
                    </td>
                    <td className="px-2 py-1 text-right font-mono">{num(r.wi)}</td>
                    <td className="px-2 py-1 text-right font-mono">{pct(r.snf1h)}</td>
                    <td className="px-2 py-1 text-right font-mono">{pct(r.oi1h)}</td>
                    <td className="px-2 py-1 text-right font-mono">
                      {pct(r.fut_taker)} / {pct(r.spot_taker)}
                    </td>
                    <td className="px-2 py-1 text-right font-mono">{r.funding == null ? "—" : `${(Number(r.funding) * 100).toFixed(3)}%`}</td>
                  </tr>
                  {open === r.id && (
                    <tr className="border-t border-border/40 bg-muted/10">
                      <td colSpan={15} className="px-2 py-2">
                        <pre className="max-h-96 overflow-auto whitespace-pre-wrap text-[10px]">
                          {detail[r.id] === undefined ? "Загрузка…" : JSON.stringify(detail[r.id], null, 2)}
                        </pre>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
            {!rows.length && (
              <tr>
                <td colSpan={15} className="px-2 py-3 text-center text-muted-foreground">
                  Пока нет записей — первая появится на ближайшем закрытии 30м свечи с подходящей связкой.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="px-2 py-1 text-[10px] text-muted-foreground">
          Хорошая сделка — дошла до +10% и остаток закрылся выше Б/У. Нажми на строку — все метрики на входе и решение.
        </div>
      </div>
    </div>
  );
}
