import { Fragment, useEffect, useMemo, useState } from "react";

// Owner 2026-12-20: Stealth live — record only (no Telegram, no trading). Two detections (quiet / active coin), each with
// two layers: «до импульса» (no price-rise condition) and «подтверждение» (first minute of the impulse). Owner only.
// Money is shown as % of the coin's market cap and as × of its normal turnover.

type W15 = {
  turnoverX: number | null;
  turnoverPctCap: number | null;
  tradesX: number | null;
  netBuyPct: number | null;
  movePct: number | null;
  bigBuys: number;
  spotShare: number | null;
  spotBuyShare: number | null;
  futBuyShare: number | null;
};
type M1 = {
  turnoverX: number | null;
  turnoverPctCap: number | null;
  jumpPct: number | null;
  flat30Pct: number | null;
  bigBuys: number;
  bigBuyPctCap: number | null;
  spotShare: number | null;
  spotBuyShare: number | null;
  futBuyShare: number | null;
};
type ExCell = {
  usd: number;
  pctCap: number | null;
  buyShare: number | null;
  bigBuys: number;
  bigBuyPctCap: number | null;
};
type Row = {
  id: number;
  coin: string;
  layer: "pre" | "confirm";
  branch: "quiet" | "active" | "unknown";
  minute_at: string;
  detected_at: string | null;
  sec: number | null;
  direction: string | null;
  entry_price: number;
  status: string;
  last_price: number | null;
  peak_price: number | null;
  peak_at: string | null;
  min_price: number | null;
  firsts: Record<string, number> | null;
  mcap: number | null;
  oi1: number | null;
  oi15: number | null;
  w15: W15 | null;
  m1: M1 | null;
  quiet: {
    quiet: boolean | null;
    yesterdayUsd: number | null;
    median20Usd: number | null;
  } | null;
  by_ex: Record<string, ExCell> | null;
};
type Adapter = {
  ex: string;
  market: string;
  instruments: number;
  connections: number;
  open: number;
  tradesLastMin: number;
  framesLastMin: number;
  reconnects: number;
  lastError: string | null;
  lastErrorAt: number | null;
};
type Status = {
  startedAt: number | null;
  lastMinute: number | null;
  lastRows: number;
  coins: number;
  coinsWithTrades: number;
  lateTrades: number;
  book: {
    requests: number;
    ok: number;
    live?: number;
    rest?: number;
    failed: Record<string, number>;
    coins: number;
    rows: number;
    at: number | null;
  };
  cgBook?: {
    coins: number;
    rows: number;
    backfilled: number;
    at: number | null;
  };
  liveBooks?: {
    books: number;
    withData: number;
    errors: Record<string, number>;
    kraken?: {
      spotConn: string;
      futConn: string;
      resyncs: number;
      checksumBad: number;
      lastError: string | null;
    };
  };
  largeOrders?: {
    openCoins: number;
    day: string | null;
    dayCoins: number;
    dayLeft: number;
    dayDone: boolean;
    stats: {
      requests: number;
      ok: number;
      empty: number;
      failed: number;
      lastError: string | null;
    };
  };
  coinglassBooks?: {
    requests: number;
    ok: number;
    empty: number;
    failed: number;
    bytes: number;
    lastError: string | null;
  };
  cg: { coins: number; ok: number; at: number | null };
  dailyQueue: number;
  errors: string[];
  adapters: Adapter[];
  candidates: {
    coin: string;
    since: number;
    until: number;
    score: number;
    reason: string;
  }[];
};
type Resp = { status: Status; rows: Row[] };

const LAYER: Record<string, string> = {
  pre: "До импульса",
  confirm: "Подтверждение",
};
const BRANCH: Record<string, string> = {
  quiet: "Тихая",
  active: "Активная",
  unknown: "Нет дневных данных",
};
const EX: Record<string, string> = {
  bingx: "BingX",
  okx: "OKX",
  bitget: "Bitget",
  gate: "Gate",
  mexc: "MEXC",
  kucoin: "KuCoin",
  kraken: "Kraken",
  coinbase: "Coinbase",
  binanceus: "Binance.US",
  cryptocom: "Crypto.com",
  upbit: "Upbit",
  htx: "HTX",
  bitfinex: "Bitfinex",
  bitstamp: "Bitstamp",
  bitmart: "BitMart",
  bithumb: "Bithumb",
  hyperliquid: "Hyperliquid",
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
const cap = (v: number | null | undefined) =>
  v == null || !Number.isFinite(v) ? "—" : `${v.toFixed(v < 0.01 ? 4 : 3)}%`;
const x = (v: number | null | undefined) =>
  v == null || !Number.isFinite(v) ? "—" : `×${v.toFixed(1)}`;
const tone = (v: number | null | undefined) =>
  v == null
    ? "text-muted-foreground"
    : v > 0
      ? "text-green-400"
      : v < 0
        ? "text-red-400"
        : "";
const rel = (a: number | null | undefined, b: number) =>
  a == null || !(b > 0) ? null : (a / b - 1) * 100;
const ago = (ms: number | null) =>
  ms == null ? "—" : `${Math.round((Date.now() - ms) / 60000)} мин назад`;

function Detail({ id, mcap }: { id: number; mcap: number | null }) {
  const [d, setD] = useState<{
    minutes: Record<string, unknown>[];
    book: Record<string, unknown>[];
  } | null>(null);
  const [e, setE] = useState<string | null>(null);
  useEffect(() => {
    fetch(`/api/stealth-live/${id}`)
      .then((r) =>
        r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`)),
      )
      .then(setD)
      .catch((er) => setE(String(er)));
  }, [id]);
  if (e) return <div className="text-red-400 text-xs p-2">{e}</div>;
  if (!d)
    return <div className="text-xs p-2 text-muted-foreground">загрузка…</div>;
  const capOf = (usd: unknown) =>
    mcap && mcap > 0 && typeof usd === "number" ? (usd / mcap) * 100 : null;
  const byMinute = new Map<
    string,
    { spot?: Record<string, unknown>; fut?: Record<string, unknown> }
  >();
  for (const m of d.minutes) {
    const k = String(m.minute_at);
    const e2 = byMinute.get(k) ?? {};
    e2[m.market === "spot" ? "spot" : "fut"] = m;
    byMinute.set(k, e2);
  }
  const books = d.book.filter((b) => b.ex !== "cg");
  return (
    <div className="p-2 space-y-3 text-xs">
      <div className="overflow-x-auto max-h-80">
        <table className="w-full">
          <thead className="text-muted-foreground sticky top-0 bg-background">
            <tr>
              <th className="text-left">Минута</th>
              <th>Фьючерсы, % капы</th>
              <th>покупки фьюч.</th>
              <th>Спот, % капы</th>
              <th>покупки спот</th>
              <th>крупные покупки</th>
              <th>Цена</th>
              <th>OI</th>
            </tr>
          </thead>
          <tbody>
            {[...byMinute.entries()].map(([k, v]) => {
              const f = v.fut;
              const s = v.spot;
              const fv = f ? Number(f.buy_usd) + Number(f.sell_usd) : null;
              const sv = s ? Number(s.buy_usd) + Number(s.sell_usd) : null;
              return (
                <tr key={k} className="border-t border-border/30">
                  <td>{dubai(k)}</td>
                  <td className="text-center">{cap(capOf(fv))}</td>
                  <td className="text-center">
                    {f && fv
                      ? `${((Number(f.buy_usd) / fv) * 100).toFixed(0)}%`
                      : "—"}
                  </td>
                  <td className="text-center">{cap(capOf(sv))}</td>
                  <td className="text-center">
                    {s && sv
                      ? `${((Number(s.buy_usd) / sv) * 100).toFixed(0)}%`
                      : "—"}
                  </td>
                  <td className="text-center">
                    {Number(f?.big_buy_n ?? 0) + Number(s?.big_buy_n ?? 0) ||
                      ""}
                  </td>
                  <td className="text-center">
                    {f?.c != null
                      ? Number(f.c).toPrecision(5)
                      : s?.c != null
                        ? Number(s.c).toPrecision(5)
                        : "—"}
                  </td>
                  <td className="text-center">
                    {f?.oi_usd != null ? cap(capOf(Number(f.oi_usd))) : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {books.length > 0 && (
        <div className="overflow-x-auto max-h-80">
          <div className="text-muted-foreground mb-1">
            Стакан (−60…+60 мин): полосы ±2% и ±5% в % капы, крупные заявки.
            Binance — через CoinGlass (полный стакан; «ушло» = исполнена или
            снята, без разделения), Bybit — только полосы; «миг» — крупная
            заявка поставлена и снята в пределах минуты.
          </div>
          <table className="w-full">
            <thead className="text-muted-foreground sticky top-0 bg-background">
              <tr>
                <th className="text-left">Минута</th>
                <th className="text-left">Биржа</th>
                <th>спред</th>
                <th>bid −2%</th>
                <th>ask +2%</th>
                <th>bid −5%</th>
                <th>ask +5%</th>
                <th>поставлено</th>
                <th>исполнено</th>
                <th>снято</th>
              </tr>
            </thead>
            <tbody>
              {books.map((b, i) => {
                const bands = (b.bands ?? {}) as {
                  bids?: Record<string, number | null>;
                  asks?: Record<string, number | null>;
                };
                const o = (b.orders ?? {}) as {
                  placed?: unknown[];
                  filled?: unknown[];
                  cancelled?: unknown[];
                  removed?: unknown[];
                  flash?: number;
                };
                return (
                  <tr key={i} className="border-t border-border/30">
                    <td>{dubai(String(b.minute_at))}</td>
                    <td>
                      {EX[String(b.ex)] ?? String(b.ex)}/{String(b.market)}
                    </td>
                    <td className="text-center">
                      {b.spread_bps != null
                        ? `${Number(b.spread_bps).toFixed(1)} bps`
                        : "—"}
                    </td>
                    <td className="text-center">
                      {cap(capOf(bands.bids?.["2"] ?? undefined))}
                    </td>
                    <td className="text-center">
                      {cap(capOf(bands.asks?.["2"] ?? undefined))}
                    </td>
                    <td className="text-center">
                      {cap(capOf(bands.bids?.["5"] ?? undefined))}
                    </td>
                    <td className="text-center">
                      {cap(capOf(bands.asks?.["5"] ?? undefined))}
                    </td>
                    <td className="text-center">{o.placed?.length || ""}</td>
                    <td className="text-center">{o.filled?.length || ""}</td>
                    <td className="text-center">
                      {o.cancelled?.length || ""}
                      {o.removed?.length ? ` ушло ${o.removed.length}` : ""}
                      {o.flash ? ` (миг ${o.flash})` : ""}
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

export default function StealthLivePage() {
  const [data, setData] = useState<Resp | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [layer, setLayer] = useState<"all" | "pre" | "confirm">("all");
  const [branch, setBranch] = useState<"all" | "quiet" | "active">("all");
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/stealth-live?limit=5000")
        .then((r) =>
          r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`)),
        )
        .then((j: Resp) => alive && (setData(j), setErr(null)))
        .catch((e) => alive && setErr(String(e)));
    void load();
    const t = setInterval(load, 60_000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, []);

  const rows = useMemo(
    () =>
      (data?.rows ?? []).filter(
        (r) =>
          (layer === "all" || r.layer === layer) &&
          (branch === "all" || r.branch === branch),
      ),
    [data, layer, branch],
  );
  const summary = useMemo(() => {
    const s = {
      n: rows.length,
      up10: 0,
      up15: 0,
      up20: 0,
      up30: 0,
      stop: 0,
      takeBeforeStop: 0,
      stopFirst: 0,
    };
    for (const r of rows) {
      const f = r.firsts ?? {};
      if (f.up10) s.up10++;
      if (f.up15) s.up15++;
      if (f.up20) s.up20++;
      if (f.up30) s.up30++;
      if (f.stop15) s.stop++;
      if (f.up10 && (!f.stop15 || f.up10 < f.stop15)) s.takeBeforeStop++;
      else if (f.stop15) s.stopFirst++;
    }
    return s;
  }, [rows]);
  const st = data?.status;

  return (
    <div className="p-3 space-y-4">
      <div>
        <h1 className="text-lg font-semibold">Stealth live</h1>
        <div className="text-xs text-muted-foreground">
          Только запись: без Telegram и без торгового бота. Две детекции — тихая
          и активная монета, в каждой слой «до импульса» (без условия на рост
          цены и без условия на направление; «погл.» — поглощение: оборот вырос,
          цена стоит, идут продажи) и «подтверждение» (проверка каждые 5 секунд
          внутри минуты). Цена, вход и исходы — по фьючерсам BingX, стоп −15%.
          Суммы — в % капитализации и в × к своей норме. Binance и Bybit —
          только через сводные данные CoinGlass (с сервера Replit они
          недоступны).
        </div>
      </div>
      {err && <div className="text-red-400 text-sm">{err}</div>}

      {st && (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded border border-border p-2 text-xs">
            <div className="font-medium mb-1">Потоки сделок по биржам</div>
            <table className="w-full">
              <thead className="text-muted-foreground">
                <tr>
                  <th className="text-left">Биржа</th>
                  <th>монет</th>
                  <th>соединений</th>
                  <th>сделок/мин</th>
                  <th>переподкл.</th>
                  <th className="text-left">последняя ошибка</th>
                </tr>
              </thead>
              <tbody>
                {st.adapters.map((a) => (
                  <tr
                    key={`${a.ex}/${a.market}`}
                    className="border-t border-border/30"
                  >
                    <td>
                      {EX[a.ex] ?? a.ex} {a.market === "fut" ? "фьюч." : "спот"}
                    </td>
                    <td className="text-center">{a.instruments}</td>
                    <td
                      className={`text-center ${a.open < a.connections ? "text-amber-400" : ""}`}
                    >
                      {a.open}/{a.connections}
                    </td>
                    <td
                      className={`text-center ${a.instruments > 0 && a.tradesLastMin === 0 ? "text-red-400" : ""}`}
                    >
                      {a.tradesLastMin}
                    </td>
                    <td className="text-center">{a.reconnects}</td>
                    <td
                      className="text-muted-foreground truncate max-w-[220px]"
                      title={a.lastError ?? ""}
                    >
                      {a.lastError
                        ? `${a.lastError} (${ago(a.lastErrorAt)})`
                        : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded border border-border p-2 text-xs space-y-1">
            <div className="font-medium">Состояние</div>
            <div>
              Последняя минута: {dubai(st.lastMinute)} · строк записано:{" "}
              {st.lastRows} · монет с сделками: {st.coinsWithTrades} из{" "}
              {st.coins} · опоздавших сделок: {st.lateTrades}
            </div>
            <div>
              Стакан: монет {st.book.coins}, запросов {st.book.requests},
              успешно {st.book.ok}
              {Object.keys(st.book.failed).length > 0 &&
                ` · ошибки: ${Object.entries(st.book.failed)
                  .map(([k, v]) => `${k} ${v}`)
                  .join(", ")}`}
            </div>
            <div>
              Живые стаканы Kraken (WebSocket): {st.liveBooks?.withData ?? 0} из{" "}
              {st.liveBooks?.books ?? 0} · спот{" "}
              {st.liveBooks?.kraken?.spotConn ?? "—"}, фьючерсы{" "}
              {st.liveBooks?.kraken?.futConn ?? "—"} · пересинхронизаций{" "}
              {st.liveBooks?.kraken?.resyncs ?? 0}
              {st.liveBooks?.kraken?.lastError
                ? ` (${st.liveBooks.kraken.lastError})`
                : ""}{" "}
              · по REST за минуту {st.book.rest ?? 0}
            </div>
            <div>
              Крупные заявки Bybit / Binance (CoinGlass): открытые — монет{" "}
              {st.largeOrders?.openCoins ?? 0}; закончившиеся за{" "}
              {st.largeOrders?.day ?? "—"} —{" "}
              {st.largeOrders?.dayDone
                ? "готово"
                : `осталось ${st.largeOrders?.dayLeft ?? 0} из ${st.largeOrders?.dayCoins ?? 0}`}{" "}
              · запросов {st.largeOrders?.stats.requests ?? 0}, пустых{" "}
              {st.largeOrders?.stats.empty ?? 0}, ошибок{" "}
              {st.largeOrders?.stats.failed ?? 0}
              {st.largeOrders?.stats.lastError
                ? ` (${st.largeOrders.stats.lastError})`
                : ""}
            </div>
            <div>
              Binance / Bybit через CoinGlass: монет {st.cgBook?.coins ?? 0},
              строк {st.cgBook?.rows ?? 0}, догружено 24ч назад{" "}
              {st.cgBook?.backfilled ?? 0} · запросов{" "}
              {st.coinglassBooks?.requests ?? 0}, пустых{" "}
              {st.coinglassBooks?.empty ?? 0}, ошибок{" "}
              {st.coinglassBooks?.failed ?? 0}
              {st.coinglassBooks?.lastError
                ? ` (${st.coinglassBooks.lastError})`
                : ""}{" "}
              · трафик {Math.round((st.coinglassBooks?.bytes ?? 0) / 1e6)} МБ
            </div>
            <div>
              CoinGlass по кандидатам (покупки/продажи, ликвидации): {st.cg.ok}{" "}
              из {st.cg.coins} · дневной оборот в очереди: {st.dailyQueue}
            </div>
            <div className="font-medium pt-1">
              Кандидаты (стакан и CoinGlass поминутно)
            </div>
            <div className="flex flex-wrap gap-1">
              {st.candidates.length === 0 && (
                <span className="text-muted-foreground">нет</span>
              )}
              {st.candidates.map((c) => (
                <span
                  key={c.coin}
                  className="rounded border border-border px-1"
                  title={`${c.reason}, с ${dubai(c.since)} до ${dubai(c.until)}`}
                >
                  {c.coin}
                </span>
              ))}
            </div>
            {st.errors.length > 0 && (
              <details>
                <summary className="text-amber-400 cursor-pointer">
                  Ошибки ({st.errors.length})
                </summary>
                {st.errors.map((e, i) => (
                  <div key={i} className="text-muted-foreground">
                    {e}
                  </div>
                ))}
              </details>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-2 text-sm">
        {(["all", "pre", "confirm"] as const).map((l) => (
          <button
            key={l}
            onClick={() => setLayer(l)}
            className={`px-2 py-1 rounded border ${layer === l ? "border-primary text-primary" : "border-border"}`}
          >
            {l === "all" ? "Оба слоя" : LAYER[l]}
          </button>
        ))}
        <span className="w-2" />
        {(["all", "quiet", "active"] as const).map((b) => (
          <button
            key={b}
            onClick={() => setBranch(b)}
            className={`px-2 py-1 rounded border ${branch === b ? "border-primary text-primary" : "border-border"}`}
          >
            {b === "all" ? "Обе детекции" : BRANCH[b]}
          </button>
        ))}
      </div>
      <div className="text-xs text-muted-foreground">
        Сигналов: {summary.n} · дошли до +10%: {summary.up10} · +15%:{" "}
        {summary.up15} · +20%: {summary.up20} · +30%: {summary.up30} · стоп
        −15%: {summary.stop} · +10% раньше стопа: {summary.takeBeforeStop}, стоп
        раньше: {summary.stopFirst}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="text-muted-foreground">
            <tr>
              <th className="text-left">Время (Дубай)</th>
              <th className="text-left">Монета</th>
              <th>Детекция</th>
              <th>Слой</th>
              <th title="«подтверждение»: секунда минуты, на которой вышел сигнал; «до импульса»: на закрытии минуты">
                сек
              </th>
              <th>Сейчас</th>
              <th>Пик</th>
              <th>Мин</th>
              <th>+10 / +20 / +30 / стоп</th>
              <th title="15 минут: оборот к норме, % капы, перекос покупок, движение цены">
                15 мин
              </th>
              <th title="минута сигнала: оборот к норме, крупные покупки, рывок">
                минута
              </th>
              <th>спот</th>
              <th>OI 15м</th>
              <th className="text-left">биржи (доля оборота)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const f = r.firsts ?? {};
              const mark = (k: string) => (f[k] ? "✓" : "·");
              const exs = Object.entries(r.by_ex ?? {})
                .sort((a, b) => b[1].usd - a[1].usd)
                .slice(0, 4);
              const tot = Object.values(r.by_ex ?? {}).reduce(
                (s, v) => s + v.usd,
                0,
              );
              return (
                <Fragment key={r.id}>
                  <tr
                    className="border-t border-border/40 cursor-pointer hover:bg-muted/30"
                    onClick={() => setOpen(open === r.id ? null : r.id)}
                  >
                    <td>{dubai(r.minute_at)}</td>
                    <td className="font-medium">{r.coin}</td>
                    <td className="text-center">{BRANCH[r.branch]}</td>
                    <td className="text-center" title={r.direction ?? ""}>
                      {LAYER[r.layer]}
                      {r.direction?.startsWith("поглощение") ? " · погл." : ""}
                    </td>
                    <td className="text-center">
                      {r.sec != null
                        ? r.sec
                        : r.layer === "confirm"
                          ? "закр."
                          : "—"}
                    </td>
                    <td
                      className={`text-center ${tone(rel(r.last_price, r.entry_price))}`}
                    >
                      {pct(rel(r.last_price, r.entry_price))}
                    </td>
                    <td className="text-center text-green-400">
                      {pct(rel(r.peak_price, r.entry_price))}
                    </td>
                    <td className="text-center text-red-400">
                      {pct(rel(r.min_price, r.entry_price))}
                    </td>
                    <td className="text-center font-mono">
                      {mark("up10")} {mark("up20")} {mark("up30")}{" "}
                      <span className={f.stop15 ? "text-red-400" : ""}>
                        {f.stop15 ? "✗" : "·"}
                      </span>
                    </td>
                    <td className="text-center">
                      {x(r.w15?.turnoverX)} · {cap(r.w15?.turnoverPctCap)} ·{" "}
                      {pct(r.w15?.netBuyPct, 0)} · {pct(r.w15?.movePct)}
                    </td>
                    <td className="text-center">
                      {x(r.m1?.turnoverX)} · {r.m1?.bigBuys ?? 0} кр. ·{" "}
                      {pct(r.m1?.jumpPct)}
                    </td>
                    <td className="text-center">
                      {r.layer === "pre"
                        ? pct(r.w15?.spotShare, 0)
                        : pct(r.m1?.spotShare, 0)}
                    </td>
                    <td className={`text-center ${tone(r.oi15)}`}>
                      {pct(r.oi15)}
                    </td>
                    <td>
                      {exs
                        .map(
                          ([k, v]) =>
                            `${k.replace(/^([^/]+)/, (m) => EX[m] ?? m)} ${tot > 0 ? Math.round((v.usd / tot) * 100) : 0}%`,
                        )
                        .join(", ")}
                    </td>
                  </tr>
                  {open === r.id && (
                    <tr>
                      <td colSpan={14} className="bg-muted/20">
                        <Detail id={r.id} mcap={r.mcap} />
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
        {rows.length === 0 && (
          <div className="text-sm text-muted-foreground p-3">
            Сигналов пока нет.
          </div>
        )}
      </div>
    </div>
  );
}
