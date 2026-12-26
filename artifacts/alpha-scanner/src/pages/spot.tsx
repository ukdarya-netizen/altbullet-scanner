import { Fragment, useEffect, useMemo, useState } from "react";

// Owner 2026-12-06: spot shadow — record-only 4H Lucy's VSA sequences (no Telegram, no trading). Owner only.

type Exit = { pct: number; at: number | null; how: string; open?: boolean };
type Row = {
  id: number;
  symbol: string;
  candle_at: string;
  variants: string[];
  colours: string | null;
  entry_price: number;
  seq_low: number | null;
  status: string;
  last_price: number | null;
  last_at: string | null;
  peak_price: number | null;
  peak_at: string | null;
  min_price: number | null;
  min_before_peak: number | null;
  firsts: Record<string, number | null> | null;
  exits: Record<string, Exit> | null;
  snf4h: number | null;
  oi4h: number | null;
  oi24h: number | null;
  fut_taker15m: number | null;
  spot_taker: number | null;
  backfilled?: boolean | null;
  change7d: number | null;
  btc24h: number | null;
  money: { obRatio?: number | null } | null;
  under_ath: number | null;
  body_pct: number | null;
  ret3d: number | null;
  filter3d: boolean | null;
};
type Resp = {
  trackDays: number;
  variants: { key: string; label: string }[];
  rows: Row[];
};

const H4 = 4 * 3_600_000;
const EXIT_LABELS: [string, string][] = [
  ["hold", "Держать"],
  ["redBright10_noStop", "Красная яркая 4ч в плюсе ≥10%, без стопа"],
  ["redWhite20_noStop", "Красная белая 4ч в плюсе ≥20%, без стопа"],
  [
    "redBright10_seqLowStop",
    "Красная яркая ≥10%, стоп под минимумом связки (недельный уровень — под зоной)",
  ],
  ["redBright10_stop15", "Красная яркая ≥10%, стоп −15%"],
  ["tp15_sl10", "Тейк +15 / стоп −10"],
  ["tp20_sl10", "Тейк +20 / стоп −10"],
  ["trail50_30_sl15", "Трейлинг +50/30, стоп −15"],
  ["tp100_sl30_14d", "Тейк +100 / стоп −30, 14 дней"],
  ["tp150_sl30_14d", "Тейк +150 / стоп −30, 14 дней"],
  ["trail20_10_sl30_14d", "Стоп −30, трейлинг с +20 на 10 п.п., 14 дней"],
];

// Owner 2026-12-14: the two live spot detections, each with its own tag (like the timeframe tags of the signals).
const LIVE_KEYS = ["ath_breakout", "weekly_level"];
const TAG_STYLE: Record<string, string> = {
  ath_breakout: "border-amber-500/60 text-amber-300",
  weekly_level: "border-sky-500/60 text-sky-300",
};

const dubai = (v: string | number | null | undefined) =>
  v == null
    ? "—"
    : new Date(v).toLocaleString("ru-RU", {
        timeZone: "Asia/Dubai",
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
const pct = (v: number | null | undefined, d = 1) =>
  v == null || !Number.isFinite(v)
    ? "—"
    : `${v > 0 ? "+" : ""}${v.toFixed(d)}%`;
const tone = (v: number | null | undefined) =>
  v == null
    ? "text-muted-foreground"
    : v > 0
      ? "text-green-400"
      : v < 0
        ? "text-red-400"
        : "text-foreground";
const price = (v: number | null | undefined) =>
  v == null ? "—" : v.toPrecision(5);
const n = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) ? v : null;

function cur(r: Row): number | null {
  return r.last_price != null ? (r.last_price / r.entry_price - 1) * 100 : null;
}
function peakPct(r: Row): number | null {
  return r.peak_price != null ? (r.peak_price / r.entry_price - 1) * 100 : null;
}

export default function SpotPage() {
  const [status, setStatus] = useState<"open" | "done" | "all">("open");
  // Owner 2026-12-14: both live detections by default; each row carries its detection tag.
  const [variant, setVariant] = useState<string>("live");
  // Owner 2026-12-25: shadow filter «no entry after +10 % over 3 days» — show all records or only those passing it.
  const [only3d, setOnly3d] = useState(false);
  const [data, setData] = useState<Resp | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [detail, setDetail] = useState<Record<number, unknown>>({});

  useEffect(() => {
    let alive = true;
    setErr(null);
    fetch(`/api/spot-shadow?status=${status}&limit=10000`)
      .then((r) =>
        r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`)),
      )
      .then((j: Resp) => alive && setData(j))
      .catch((e) => alive && setErr(String(e)));
    return () => {
      alive = false;
    };
  }, [status]);

  const rows = useMemo(
    () =>
      (data?.rows ?? []).filter(
        (r) =>
          (variant === "all"
            ? true
            : variant === "live"
              ? r.variants.some((v) => LIVE_KEYS.includes(v))
              : r.variants.includes(variant)) &&
          (!only3d || r.filter3d === true),
      ),
    [data, variant, only3d],
  );
  const label = (k: string) =>
    data?.variants.find((v) => v.key === k)?.label ?? k;

  const summary = useMemo(() => {
    const s = {
      n: rows.length,
      cur: 0,
      curN: 0,
      up10: 0,
      up50: 0,
      up100: 0,
      down15: 0,
      exits: {} as Record<string, { sum: number; n: number; closed: number }>,
    };
    for (const r of rows) {
      const c = cur(r);
      if (c != null) {
        s.cur += c;
        s.curN++;
      }
      if (r.firsts?.up10 != null) s.up10++;
      if (r.firsts?.up50 != null) s.up50++;
      if (r.firsts?.up100 != null) s.up100++;
      if (r.firsts?.down15 != null) s.down15++;
      for (const [k] of EXIT_LABELS) {
        const e = r.exits?.[k];
        if (!e) continue;
        const x = (s.exits[k] ??= { sum: 0, n: 0, closed: 0 });
        x.sum += e.pct;
        x.n++;
        if (!e.open) x.closed++;
      }
    }
    return s;
  }, [rows]);

  const toggle = (id: number) => {
    setOpen(open === id ? null : id);
    if (detail[id] === undefined) {
      fetch(`/api/spot-shadow/${id}`)
        .then((r) => r.json())
        .then((j) => setDetail((d) => ({ ...d, [id]: j })))
        .catch(() => null);
    }
  };

  const share = (k: number) =>
    summary.n ? `${Math.round((k / summary.n) * 100)}%` : "—";

  return (
    <div className="space-y-4 p-4">
      <div>
        <h1 className="text-lg font-semibold">Спот — теневая запись</h1>
        <p className="text-xs text-muted-foreground">
          Две детекции: «Пробой у максимума» (с 13.12) и «Недельный уровень» (с
          14.12); связки Lucy's VSA на 4ч остановлены, их записи — история (с
          25.12 не сопровождаются). Тень с 25.12: фильтр «рост за 3 дня до входа
          &lt;10%» и выход «стоп −30, трейлинг с +20 на 10 п.п., 14 дней».
          Только запись: без сообщений и без торговли. Вход по закрытию 4ч
          свечи, сопровождение {data?.trackDays ?? 90} дней, снимок метрик
          каждые 4 часа. Время — Дубай.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {(["open", "done", "all"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={`rounded border px-2 py-1 ${status === s ? "border-primary text-primary" : "border-border text-muted-foreground"}`}
          >
            {s === "open" ? "Открытые" : s === "done" ? "Завершённые" : "Все"}
          </button>
        ))}
        <span className="mx-2 border-l border-border" />
        <button
          onClick={() => setVariant("all")}
          className={`rounded border px-2 py-1 ${variant === "all" ? "border-primary text-primary" : "border-border text-muted-foreground"}`}
        >
          Все
        </button>
        <button
          onClick={() => setVariant("live")}
          className={`rounded border px-2 py-1 ${variant === "live" ? "border-primary text-primary" : "border-border text-muted-foreground"}`}
        >
          Обе живые детекции
        </button>
        {(data?.variants ?? []).map((v) => (
          <button
            key={v.key}
            onClick={() => setVariant(v.key)}
            className={`rounded border px-2 py-1 ${variant === v.key ? "border-primary text-primary" : "border-border text-muted-foreground"}`}
          >
            {v.label}
          </button>
        ))}
        <span className="mx-2 border-l border-border" />
        <button
          onClick={() => setOnly3d((x) => !x)}
          title="Тень: не входить, если за 3 дня до входа рост ≥10%"
          className={`rounded border px-2 py-1 ${only3d ? "border-primary text-primary" : "border-border text-muted-foreground"}`}
        >
          Фильтр: рост за 3 дня &lt;10%
        </button>
      </div>

      {err && (
        <div className="text-xs text-red-400">Ошибка загрузки: {err}</div>
      )}

      <div className="grid grid-cols-2 gap-2 text-xs md:grid-cols-6">
        <Stat label="Записей" value={String(summary.n)} />
        <Stat
          label="Сейчас, в среднем"
          value={pct(summary.curN ? summary.cur / summary.curN : null)}
        />
        <Stat label="Дошли до +10%" value={share(summary.up10)} />
        <Stat label="Дошли до +50%" value={share(summary.up50)} />
        <Stat label="Дошли до +100%" value={share(summary.up100)} />
        <Stat label="Падали до −15%" value={share(summary.down15)} />
      </div>

      <div className="overflow-x-auto rounded border border-border">
        <table className="w-full text-xs">
          <thead className="bg-muted/30 text-muted-foreground">
            <tr>
              <th className="px-2 py-1 text-left">Выход</th>
              <th className="px-2 py-1 text-right">Средний итог</th>
              <th className="px-2 py-1 text-right">Закрыто по правилу</th>
            </tr>
          </thead>
          <tbody>
            {EXIT_LABELS.map(([k, l]) => {
              const e = summary.exits[k];
              return (
                <tr key={k} className="border-t border-border/40">
                  <td className="px-2 py-1">{l}</td>
                  <td
                    className={`px-2 py-1 text-right font-mono ${tone(e ? e.sum / e.n : null)}`}
                  >
                    {pct(e ? e.sum / e.n : null)}
                  </td>
                  <td className="px-2 py-1 text-right font-mono">
                    {e ? `${e.closed} из ${e.n}` : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="px-2 py-1 text-[10px] text-muted-foreground">
          Незакрытые по правилу посчитаны по последней цене.
        </div>
      </div>

      <div className="overflow-x-auto rounded border border-border">
        <table className="w-full whitespace-nowrap text-xs">
          <thead className="bg-muted/30 text-muted-foreground">
            <tr>
              <th className="px-2 py-1 text-left">Монета</th>
              <th className="px-2 py-1 text-left">Вход (закрытие 4ч)</th>
              <th className="px-2 py-1 text-left">Паттерн</th>
              <th className="px-2 py-1 text-left">Цвета</th>
              <th className="px-2 py-1 text-right">Цена входа</th>
              <th className="px-2 py-1 text-right">Сейчас</th>
              <th className="px-2 py-1 text-right">Пик</th>
              <th className="px-2 py-1 text-right">Дней до пика</th>
              <th className="px-2 py-1 text-right">Мин. до пика</th>
              <th className="px-2 py-1 text-right">До ATH</th>
              <th className="px-2 py-1 text-right">Тело 4ч</th>
              <th className="px-2 py-1 text-right">+100/−30 14д</th>
              <th className="px-2 py-1 text-right">+150/−30 14д</th>
              <th className="px-2 py-1 text-right">Свеча ≥10%</th>
              <th className="px-2 py-1 text-right">+20/−10</th>
              <th className="px-2 py-1 text-right">Трейл 50/30</th>
              <th className="px-2 py-1 text-right">−30 / трейл +20/10</th>
              <th className="px-2 py-1 text-right">Рост 3д до входа</th>
              <th className="px-2 py-1 text-right">SNF 4ч</th>
              <th className="px-2 py-1 text-right">OI 4ч</th>
              <th className="px-2 py-1 text-right">
                Тейкеры свечи входа фьюч / спот
              </th>
              <th className="px-2 py-1 text-right">7д до входа</th>
              <th className="px-2 py-1 text-left">Статус</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const entryAt = new Date(r.candle_at).getTime() + H4;
              const pk = peakPct(r);
              const daysToPeak = r.peak_at
                ? (new Date(r.peak_at).getTime() - entryAt) / 86_400_000
                : null;
              const mbp =
                r.min_before_peak != null
                  ? (r.min_before_peak / r.entry_price - 1) * 100
                  : null;
              const ex = (k: string) => r.exits?.[k];
              return (
                <Fragment key={r.id}>
                  <tr
                    onClick={() => toggle(r.id)}
                    className="cursor-pointer border-t border-border/40 hover:bg-muted/20"
                  >
                    <td className="px-2 py-1 font-medium">
                      {r.symbol.replace("-USDT", "")}
                    </td>
                    <td className="px-2 py-1">{dubai(entryAt)}</td>
                    <td className="px-2 py-1">
                      {r.variants.map((v) => (
                        <span
                          key={v}
                          className={`mr-1 rounded border px-1.5 py-0.5 text-[10px] ${TAG_STYLE[v] ?? "border-border text-muted-foreground"}`}
                        >
                          {label(v)}
                        </span>
                      ))}
                    </td>
                    <td className="px-2 py-1 font-mono">{r.colours ?? "—"}</td>
                    <td className="px-2 py-1 text-right font-mono">
                      {price(r.entry_price)}
                    </td>
                    <td
                      className={`px-2 py-1 text-right font-mono ${tone(cur(r))}`}
                    >
                      {pct(cur(r))}
                    </td>
                    <td
                      className={`px-2 py-1 text-right font-mono ${tone(pk)}`}
                    >
                      {pct(pk)}
                    </td>
                    <td className="px-2 py-1 text-right font-mono">
                      {daysToPeak == null ? "—" : daysToPeak.toFixed(1)}
                    </td>
                    <td
                      className={`px-2 py-1 text-right font-mono ${tone(mbp)}`}
                    >
                      {pct(mbp)}
                    </td>
                    <td
                      className={`px-2 py-1 text-right font-mono ${tone(n(r.under_ath))}`}
                    >
                      {pct(n(r.under_ath))}
                    </td>
                    <td className="px-2 py-1 text-right font-mono">
                      {pct(n(r.body_pct))}
                    </td>
                    {[
                      "tp100_sl30_14d",
                      "tp150_sl30_14d",
                      "redBright10_noStop",
                      "tp20_sl10",
                      "trail50_30_sl15",
                      "trail20_10_sl30_14d",
                    ].map((k) => (
                      <td
                        key={k}
                        className={`px-2 py-1 text-right font-mono ${tone(ex(k)?.pct)}`}
                      >
                        {ex(k)
                          ? `${pct(ex(k)!.pct)}${ex(k)!.open ? " ·" : ""}`
                          : "—"}
                      </td>
                    ))}
                    <td
                      className={`px-2 py-1 text-right font-mono ${r.filter3d === true ? "text-green-400" : r.filter3d === false ? "text-red-400" : "text-muted-foreground"}`}
                    >
                      {pct(n(r.ret3d))}
                      {r.filter3d === true
                        ? " ✓"
                        : r.filter3d === false
                          ? " ✗"
                          : ""}
                    </td>
                    <td
                      className={`px-2 py-1 text-right font-mono ${tone(n(r.snf4h))}`}
                    >
                      {pct(n(r.snf4h))}
                    </td>
                    <td
                      className={`px-2 py-1 text-right font-mono ${tone(n(r.oi4h))}`}
                    >
                      {pct(n(r.oi4h))}
                    </td>
                    <td className="px-2 py-1 text-right font-mono">
                      {pct(n(r.fut_taker15m))} / {pct(n(r.spot_taker))}
                    </td>
                    <td
                      className={`px-2 py-1 text-right font-mono ${tone(n(r.change7d))}`}
                    >
                      {pct(n(r.change7d))}
                    </td>
                    <td className="px-2 py-1">
                      {r.status === "open" ? "открыта" : "завершена"}
                      {r.backfilled ? " · догон" : ""}
                    </td>
                  </tr>
                  {open === r.id && (
                    <tr className="border-t border-border/40 bg-muted/10">
                      <td colSpan={23} className="whitespace-normal px-2 py-2">
                        <Detail row={r} detail={detail[r.id]} />
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
        <div className="px-2 py-1 text-[10px] text-muted-foreground">
          «·» — по правилу ещё не закрыта, показан результат по последней цене.
          Тейкеры — за саму 4ч свечу входа (закрытые 15м бары). «догон» — свеча
          найдена позже, живых метрик на входе нет. Нажми на строку — все
          выходы, пороги и метрики.
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded border border-border px-2 py-1.5">
      <div className="text-[10px] text-muted-foreground">{label}</div>
      <div className="font-mono text-sm">{value}</div>
    </div>
  );
}

function Detail({ row, detail }: { row: Row; detail: unknown }) {
  const firsts = row.firsts ?? {};
  const entryAt = new Date(row.candle_at).getTime() + H4;
  const d = detail as
    | {
        row?: Record<string, unknown>;
        snapshots?: { slot_at: string; price: number }[];
      }
    | undefined;
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <div>
        <div className="mb-1 text-[10px] uppercase text-muted-foreground">
          Выходы
        </div>
        {EXIT_LABELS.map(([k, l]) => {
          const e = row.exits?.[k];
          return (
            <div key={k} className="flex justify-between gap-2">
              <span>{l}</span>
              <span className={`font-mono ${tone(e?.pct)}`}>
                {e
                  ? `${pct(e.pct)} ${e.open ? "(открыта)" : `· ${dubai(e.at != null ? e.at + H4 : null)}`}`
                  : "—"}
              </span>
            </div>
          );
        })}
      </div>
      <div>
        <div className="mb-1 text-[10px] uppercase text-muted-foreground">
          Когда впервые
        </div>
        {Object.entries(firsts).map(([k, t]) => (
          <div key={k} className="flex justify-between gap-2">
            <span>
              {k.startsWith("up") ? `+${k.slice(2)}%` : `−${k.slice(4)}%`}
            </span>
            <span className="font-mono">
              {t == null
                ? "—"
                : `${dubai(t + H4)} · ${((t + H4 - entryAt) / 86_400_000).toFixed(1)} д`}
            </span>
          </div>
        ))}
      </div>
      <div>
        <div className="mb-1 text-[10px] uppercase text-muted-foreground">
          Снимки метрик (каждые 4ч)
        </div>
        {!d ? (
          <div className="text-muted-foreground">загрузка…</div>
        ) : (
          <div>
            <div>Снимков: {d.snapshots?.length ?? 0}</div>
            <details className="mt-1">
              <summary className="cursor-pointer text-muted-foreground">
                Метрики на входе и контекст
              </summary>
              <pre className="mt-1 max-h-96 overflow-auto text-[10px]">
                {JSON.stringify(
                  {
                    entry_metrics: d.row?.entry_metrics,
                    context: d.row?.context,
                  },
                  null,
                  1,
                )}
              </pre>
            </details>
            <details className="mt-1">
              <summary className="cursor-pointer text-muted-foreground">
                Все снимки
              </summary>
              <pre className="mt-1 max-h-96 overflow-auto text-[10px]">
                {JSON.stringify(d.snapshots, null, 1)}
              </pre>
            </details>
          </div>
        )}
      </div>
    </div>
  );
}
