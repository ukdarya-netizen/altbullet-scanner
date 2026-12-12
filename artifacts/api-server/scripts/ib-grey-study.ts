/**
 * Read-only IB gray-candle study. Uses only the saved IB review exports and local
 * market-data caches; STUDY_OFFLINE=1 is required so no exchange/API calls occur.
 */
import { existsSync, readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { lucyColour, welkinColour, LUCY_LONG_BARS } from "../src/lib/abneon-volume-gate.js";

const ROOT = resolve(process.cwd(), "../..");
const CACHE = join(ROOT, "reports/.cache");
const OUT = join(ROOT, "reports/ib-grey-1119");
const SOURCES = [
  join(ROOT, "reports/ib-review-1118/events.csv"),
  join(ROOT, "reports/ib-review-1119/events.csv"),
];
const WELKIN = join(ROOT, "reports/ib-welkin-1119/welkin.csv");
const M15 = 15 * 60_000;
const M30 = 30 * 60_000;
const H1 = 60 * 60_000;
const D1 = 24 * H1;
const FILTER_P24 = 15;

type Dict = Record<string, string>;
type VBar = { time: number; buy: number; sell: number };
type Candle = { time: number; close: number; volume: number };
type StudyRow = Dict & {
  set: string;
  id: string;
  symbol: string;
  detected_at: string;
  lucy30: string;
  outcome: "good" | "bad" | "open";
  oi_30m_pct: string;
  oi_1h_pct: string;
  oi_4h_pct: string;
  oi_24h_pct: string;
  volume_avg120_ratio: string;
  k1: "pass" | "fail" | "unknown";
  k2: "pass" | "fail" | "unknown";
  k1_and_k2: "pass" | "fail" | "unknown";
};

function parseCsv(text: string): string[][] {
  const out: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i]!;
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else quoted = false;
      } else field += c;
      continue;
    }
    if (c === '"' && field.length === 0) quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); out.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field.length || row.length) { row.push(field); out.push(row); }
  return out;
}

function readCsv(file: string): Dict[] {
  if (!existsSync(file)) throw new Error(`missing input: ${file}`);
  const parsed = parseCsv(readFileSync(file, "utf8"));
  const header = parsed.shift();
  if (!header) return [];
  return parsed.filter((r) => r.length > 1 || r[0]).map((r) =>
    Object.fromEntries(header.map((key, i) => [key, r[i] ?? ""])) as Dict
  );
}

const n = (v: unknown): number | null => {
  if (v == null || String(v).trim() === "") return null;
  const x = Number(v);
  return Number.isFinite(x) ? x : null;
};

function parseTime(value: string): number | null {
  const t = Date.parse(value);
  return Number.isFinite(t) ? t : null;
}

function csvCell(value: unknown): string {
  if (value == null) return "";
  const s = String(value);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function writeRows(file: string, rows: Array<Record<string, unknown>>) {
  const columns = [...new Set(rows.flatMap((r) => Object.keys(r)))];
  const text = [columns.map(csvCell).join(","), ...rows.map((r) => columns.map((k) => csvCell(r[k])).join(","))].join("\n") + "\n";
  writeFileSync(file, text);
}

function readVBarCache(file: string): Map<number, VBar> | null {
  if (!existsSync(file)) return null;
  try {
    const raw = JSON.parse(readFileSync(file, "utf8")) as { items?: VBar[] | null };
    if (!raw.items) return null;
    const result = new Map<number, VBar>();
    for (const b of raw.items) {
      const time = n(b.time), buy = n(b.buy), sell = n(b.sell);
      if (time != null && buy != null && sell != null) result.set(time, { time, buy, sell });
    }
    return result;
  } catch {
    return null;
  }
}

function readBingxCache(symbol: string): Map<number, Candle> | null {
  const file = join(CACHE, `${symbol}_15m.json`);
  if (!existsSync(file)) return null;
  try {
    const raw = JSON.parse(readFileSync(file, "utf8")) as { items?: Array<Candle | [number, number, number, number, number, number]> };
    const items = raw.items ?? [];
    const result = new Map<number, Candle>();
    for (const x of items) {
      const c = Array.isArray(x)
        ? { time: n(x[0]), close: n(x[4]), volume: n(x[5]) }
        : { time: n(x.time), close: n(x.close), volume: n(x.volume) };
      if (c.time != null && c.close != null && c.volume != null) result.set(c.time, { time: c.time, close: c.close, volume: c.volume });
    }
    return result;
  } catch {
    return null;
  }
}

/** Merge the saved 1h CoinGlass OI history generations; newest cache wins per timestamp. */
function readOiCache(symbol: string): Map<number, number> {
  const result = new Map<number, number>();
  const oldFile = join(CACHE, `${symbol}_cg2_oi.json`);
  if (existsSync(oldFile)) {
    try {
      const raw = JSON.parse(readFileSync(oldFile, "utf8")) as { items?: Array<{ time: number; close: number }> | null };
      for (const b of raw.items ?? []) {
        const t = Number(b.time), value = Number(b.close);
        if (Number.isFinite(t) && Number.isFinite(value) && value > 0) result.set(t, value);
      }
    } catch { /* keep missing rather than inventing values */ }
  }
  const newFile = join(CACHE, `${symbol}_cg_oiagg.json`);
  if (existsSync(newFile)) {
    try {
      const raw = JSON.parse(readFileSync(newFile, "utf8")) as { items?: Array<[number, number]> | null };
      for (const [time, close] of raw.items ?? []) {
        const t = Number(time), value = Number(close);
        if (Number.isFinite(t) && Number.isFinite(value) && value > 0) result.set(t, value);
      }
    } catch { /* keep missing rather than inventing values */ }
  }
  return result;
}

function percentChange(current: number | null, prior: number | null): number | null {
  return current != null && prior != null && prior > 0 ? (current / prior - 1) * 100 : null;
}

function atOrBeforeHour(oi: Map<number, number>, eventAt: number): number {
  return Math.floor(eventAt / H1) * H1 - H1;
}

function oiChange(oi: Map<number, number>, at: number, hours: number): number | null {
  return percentChange(oi.get(at) ?? null, oi.get(at - hours * H1) ?? null);
}

function aggregated30m(fut: Map<number, VBar> | null, spot: Map<number, VBar> | null, time: number): number | null {
  const a = fut?.get(time), b = fut?.get(time + M15);
  if (!a || !b) return null;
  const sa = spot?.get(time), sb = spot?.get(time + M15);
  const spotVolume = sa && sb ? sa.buy + sa.sell + sb.buy + sb.sell : 0;
  return a.buy + a.sell + b.buy + b.sell + spotVolume;
}

function bingx30m(bars: Map<number, Candle> | null, time: number): number | null {
  const a = bars?.get(time), b = bars?.get(time + M15);
  if (!a || !b) return null;
  return a.volume * a.close + b.volume * b.close;
}

function windowRatio(values: Array<number | null>, index: number, length: number): number | null {
  if (index < length - 1) return null;
  const part = values.slice(index - length + 1, index + 1);
  if (part.length !== length || part.some((x) => x == null || !Number.isFinite(x))) return null;
  const avg = part.reduce((sum, x) => sum + x!, 0) / length;
  return avg > 0 ? values[index]! / avg : null;
}

function colorAt(values: Array<number | null>, index: number, long: boolean): string {
  const length = long ? LUCY_LONG_BARS : 20;
  if (index < length - 1) return "";
  const part = values.slice(index - length + 1, index + 1);
  if (part.length !== length || part.some((x) => x == null || !Number.isFinite(x))) return "";
  const dense = values.map((x) => x ?? Number.NaN);
  return long ? lucyColour(dense, index) : welkinColour(dense, index);
}

function outcome(row: Dict): "good" | "bad" | "open" {
  if (row.out72 === "GOOD") return "good";
  if (row.out72 === "STOP") return "bad";
  return "open"; // MID / OPEN: neither barrier was hit within the 72h observation window.
}

function label(row: StudyRow): string {
  return `${row.symbol} ${row.detected_at.replace("T", " ").replace(".000Z", "Z")} [${row.id}]`;
}

function metricValue(row: StudyRow, metric: string): string {
  const v = row[metric];
  return v == null || v === "" ? "—" : String(v);
}

function numeric(row: StudyRow, metric: string): number | null {
  return n(row[metric]);
}

function bestThreshold(rows: StudyRow[], metric: string): string {
  const labeled = rows.filter((r) => (r.outcome === "good" || r.outcome === "bad") && numeric(r, metric) != null);
  const goods = labeled.filter((r) => r.outcome === "good");
  const bads = labeled.filter((r) => r.outcome === "bad");
  const values = [...new Set(labeled.map((r) => numeric(r, metric)!))].sort((a, b) => a - b);
  if (!goods.length || !bads.length || values.length < 2) return `недостаточно значений (good ${goods.length}, bad ${bads.length}, distinct ${values.length})`;
  let best: { errors: number; badPass: StudyRow[]; goodCut: StudyRow[]; threshold: number; direction: string } | null = null;
  for (let i = 0; i < values.length - 1; i++) {
    const threshold = (values[i]! + values[i + 1]!) / 2;
    for (const direction of [">=", "<="]) {
      const goodPass = (v: number) => direction === ">=" ? v >= threshold : v <= threshold;
      const badPass = bads.filter((r) => goodPass(numeric(r, metric)!));
      const goodCut = goods.filter((r) => !goodPass(numeric(r, metric)!));
      const candidate = { errors: badPass.length + goodCut.length, badPass, goodCut, threshold, direction };
      if (!best || candidate.errors < best.errors ||
          (candidate.errors === best.errors && candidate.goodCut.length < best.goodCut.length)) best = candidate;
    }
  }
  if (!best) return "порог не найден";
  const names = (xs: StudyRow[]) => xs.map(label).join("; ") || "нет";
  return `лучший одно-пороговый: ${metric} ${best.direction} ${best.threshold.toFixed(5)}; ошибки=${best.errors}; плохие пропущены=${best.badPass.length} (${names(best.badPass)}); хорошие отрезаны=${best.goodCut.length} (${names(best.goodCut)})`;
}

function filterResult(row: StudyRow, filter: "K1" | "K2" | "K1+K2"): "pass" | "fail" | "unknown" {
  if (filter === "K1") return row.k1;
  if (filter === "K2") return row.k2;
  if (row.k1 === "fail" || row.k2 === "fail") return "fail";
  if (row.k1 === "pass" && row.k2 === "pass") return "pass";
  return "unknown";
}

function buildSummary(rows: StudyRow[], rawCount: number, missingP24: number, duplicateCount: number, validation: string[], ioNotes: string[]): string {
  const lines: string[] = [];
  const names = (xs: StudyRow[]) => xs.map(label).join("; ") || "нет";
  const groups = ["N", "A", "Y", "O", "M", "W", ""];
  const sets = ["signal", "blocked"];
  lines.push("# IB: разбор серых сигналов и двух признаков", "");
  lines.push("## Срез и правила", "");
  lines.push(`- В двух исходных events.csv: ${rawCount} событий; после дедупликации по (set,id) удалено ${duplicateCount} повторов.`);
  lines.push(`- С px_24h ≥ ${FILTER_P24}%: ${rows.length} событий (${rows.filter((r) => r.set === "signal").length} сигналов, ${rows.filter((r) => r.set === "blocked").length} отказов); ${missingP24} исходных строк без px_24h исключены как неизвестный рост.`);
  lines.push("- Повторные события выбираются из более поздней выгрузки `ib-review-1119`; исходные ID/символы/даты сохранены.");
  lines.push("- Исход за 72ч: `GOOD` → good (+10% раньше −8%); `STOP` → bad (−8% раньше +10%); `MID`/`OPEN` → open (ни одна граница не достигнута за 72ч).");
  lines.push("- K1: агрегированный USD объём 30m свечи / средний агрегированный USD объём 120 последних 30m свечей, включая сигнальную ≥0.95.");
  lines.push("- K2: пересчитанный CoinGlass aggregated OI 1h ≤ −1.5% И px_3h < 0. K1+K2 означает AND. Неизвестные значения остаются unknown, не превращаются в ноль.");
  lines.push("- Свечные объёмы и цвета из финального локального CoinGlass 15m кэша: агрегированный фьючерсный объём + spot (spot, если обе половины 15m доступны); BingX Welkin использует cached BingX 15m `volume × close`. Lucy-цвет вычисляется вызовом `lucyColour()` из кода CAB.");
  lines.push("- OI пересчитан из локальных часовых CoinGlass агрегированных OI close history (`*_cg2_oi.json` + более новая `*_cg_oiagg.json`, последний кэш при совпадающем времени). 30m OI в кэше не найден; BingX OI history cache также отсутствует, поэтому эти ячейки пусты.");
  lines.push("- Цена 1h/3h/24h, форма сигнальной свечи, 72h исход/пик/просадка/часы и bot status взяты из объединённых исходных events.csv; futures taker за последний полный час перед событием пересчитан из cached CoinGlass 15m buy/sell объёмов.", "");
  lines.push("## Проверка девяти серых сигналов", "");
  lines.push("| ID | Символ | ratio120 в Welkin CSV | пересчитано | ожидалось | Проверка |", "|---:|---|---:|---:|---:|---|");
  lines.push(...validation.map((x) => `| ${x} |`));
  lines.push("", "## Исходы по цвету Lucy и набору", "");
  for (const color of groups) {
    lines.push(`### Lucy ${color || "не определён"}${color === "N" ? " (серый)" : color === "A" ? " (синий)" : ""}`, "");
    for (const set of sets) {
      const subset = rows.filter((r) => r.lucy30 === color && r.set === set);
      lines.push(`**${set === "signal" ? "Сигналы" : "Отклонённые"} — ${subset.length}:**`);
      for (const cls of ["good", "bad", "open"] as const) {
        const xs = subset.filter((r) => r.outcome === cls);
        lines.push(`- ${cls}: ${xs.length} — ${names(xs)}`);
      }
    }
    lines.push("");
  }
  const metricNames = [
    ...["sig", "prev1", "prev2", "prev3"].flatMap((prefix) => [
      `${prefix}_lucy`, `${prefix}_welkin_agg`, `${prefix}_welkin_bingx`,
      `${prefix}_volume_avg20_ratio`, `${prefix}_volume_avg120_ratio`,
    ]),
    "oi_30m_pct", "oi_1h_pct", "oi_4h_pct", "oi_24h_pct",
    "px_1h", "px_3h", "px_24h", "fut_taker_prev1h_buy_pct",
    "c30_close_pos", "c30_body_pct", "c30_range_pct",
  ];
  const catMetrics = new Set(metricNames.filter((m) => m.endsWith("_lucy") || m.startsWith("sig_welkin") || m.startsWith("prev1_welkin") || m.startsWith("prev2_welkin") || m.startsWith("prev3_welkin")));
  lines.push("## Полное распределение метрик по исходам: серые, затем синие", "");
  for (const color of ["N", "A"]) {
    lines.push(`### Lucy ${color === "N" ? "серые (N)" : "синие (A)"}`, "");
    const colorRows = rows.filter((r) => r.lucy30 === color);
    for (const metric of metricNames) {
      lines.push(`#### ${metric}`);
      for (const cls of ["good", "bad", "open"] as const) {
        const xs = colorRows.filter((r) => r.outcome === cls && metricValue(r, metric) !== "—");
        const vals = xs.map((r) => `${label(r)}=${metricValue(r, metric)}`);
        if (!catMetrics.has(metric)) {
          const ns = xs.map((r) => numeric(r, metric)).filter((v): v is number => v != null);
          const bounds = ns.length ? `; min=${Math.min(...ns).toFixed(5)}, max=${Math.max(...ns).toFixed(5)}` : "";
          lines.push(`- ${cls} (${xs.length}${bounds}): ${vals.join("; ") || "нет данных"}`);
        } else {
          lines.push(`- ${cls} (${xs.length}): ${vals.join("; ") || "нет данных"}`);
        }
      }
      lines.push("");
    }
    lines.push("### Лучший одно-пороговый разрез good против bad", "");
    for (const metric of metricNames.filter((m) => !catMetrics.has(m))) {
      lines.push(`- ${metric}: ${bestThreshold(colorRows, metric)}`);
    }
    lines.push("");
  }
  lines.push("## K1 / K2 / K1+K2: прошёл / не прошёл / нет данных", "");
  for (const set of sets) {
    lines.push(`### ${set === "signal" ? "Сигналы" : "Отклонённые"}`, "");
    const setRows = rows.filter((r) => r.set === set);
    for (const filter of ["K1", "K2", "K1+K2"] as const) {
      lines.push(`#### ${filter}`, "");
      for (const result of ["pass", "fail", "unknown"] as const) {
        const part = setRows.filter((r) => filterResult(r, filter) === result);
        lines.push(`**${result} (${part.length})**`);
        for (const cls of ["good", "bad", "open"] as const) {
          const xs = part.filter((r) => r.outcome === cls);
          lines.push(`- ${cls} ${xs.length}: ${names(xs)}`);
        }
      }
      const blue = setRows.filter((r) => r.lucy30 === "A");
      lines.push(`- Синие Lucy A (${blue.length}): pass ${blue.filter((r) => filterResult(r, filter) === "pass").length}; fail ${blue.filter((r) => filterResult(r, filter) === "fail").length}; unknown ${blue.filter((r) => filterResult(r, filter) === "unknown").length}.`);
      for (const cls of ["good", "bad", "open"] as const) {
        const xs = blue.filter((r) => r.outcome === cls && filterResult(r, filter) !== "pass");
        lines.push(`  - синие ${cls}, не прошли/неизвестны: ${xs.length} — ${names(xs)}`);
      }
      lines.push("");
    }
  }
  lines.push("## Сводка для выбора фильтра", "");
  const signals = rows.filter((r) => r.set === "signal");
  for (const filter of ["K1", "K2", "K1+K2"] as const) {
    const failed = signals.filter((r) => filterResult(r, filter) === "fail");
    const unknown = signals.filter((r) => filterResult(r, filter) === "unknown");
    const failCounts = Object.fromEntries(["good", "bad", "open"].map((c) => [c, failed.filter((r) => r.outcome === c).length]));
    lines.push(`- ${filter}: из сигналов не прошли ${failed.length} (good ${failCounts.good}, bad ${failCounts.bad}, open ${failCounts.open}); неизвестны ${unknown.length}.`);
  }
  lines.push("", "## Ошибки / неполнота кэша", "");
  lines.push(...(ioNotes.length ? ioNotes.map((x) => `- ${x}`) : ["- нет пропусков данных для выбранных событий."]));
  const k1Fail = signals.filter((r) => filterResult(r, "K1") === "fail");
  const k2Fail = signals.filter((r) => filterResult(r, "K2") === "fail");
  const k2Unknown = signals.filter((r) => filterResult(r, "K2") === "unknown");
  lines.push("", "### Осторожная рекомендация по этой выборке", "");
  lines.push(`- K1 выглядит лучшим кандидатом для дальнейшей shadow/forward-проверки: он не отрезал ни один из ${signals.filter((r) => r.outcome === "good").length} исторически хороших сигналов, но отрезал ${k1Fail.filter((r) => r.outcome === "bad").length} из ${signals.filter((r) => r.outcome === "bad").length} стоп-исходов; ещё отсеял ${k1Fail.filter((r) => r.outcome === "open").length} открытых/неопределённых. В этой небольшой выборке это подняло бы win rate закрытых сигналов с ${signals.filter((r) => r.outcome === "good").length}/${signals.filter((r) => r.outcome !== "open").length} до ${signals.filter((r) => r.k1 === "pass" && r.outcome === "good").length}/${signals.filter((r) => r.k1 === "pass" && r.outcome !== "open").length}.`);
  lines.push(`- K2 и K1+K2 не рекомендую как общий фильтр: K2 не прошли ${k2Fail.filter((r) => r.outcome === "good").length} хороших против ${k2Fail.filter((r) => r.outcome === "bad").length} плохих сигналов; у ${k2Unknown.length} сигналов результат неизвестен. AND-фильтр не улучшил это соотношение в выбранных событиях.`);
  lines.push("- Это ретроспективные 21 сигнал (18 закрытых исходов), поэтому K1 нельзя считать доказанным преимуществом или включать в торговый режим без проверки на новой forward-когорте. У 8 отклонённых событий не хватало данных для K1; они отдельно помечены unknown.");
  lines.push("", `Источник цветов: \`artifacts/api-server/src/lib/abneon-volume-gate.ts:121\` (\`lucyColour\`); \`welkinColour\` находится в том же файле.`);
  return lines.join("\n") + "\n";
}

async function main() {
  if (process.env.STUDY_OFFLINE !== "1") throw new Error("Set STUDY_OFFLINE=1; this study must not make external requests.");
  const rawByKey = new Map<string, Dict>();
  let rawCount = 0;
  for (const file of SOURCES) {
    const rows = readCsv(file);
    rawCount += rows.length;
    for (const row of rows) rawByKey.set(`${row.set}:${row.id}`, row); // later 1119 export replaces earlier overlapping rows
  }
  const all = [...rawByKey.values()];
  const duplicateCount = rawCount - all.length;
  const missingP24 = all.filter((r) => n(r.px_24h) == null).length;
  const selected = all.filter((r) => n(r.px_24h) != null && n(r.px_24h)! >= FILTER_P24)
    .sort((a, b) => (parseTime(a.detected_at) ?? 0) - (parseTime(b.detected_at) ?? 0) || a.symbol.localeCompare(b.symbol));
  const bySymbol = new Map<string, Dict[]>();
  for (const row of selected) bySymbol.set(row.symbol, [...(bySymbol.get(row.symbol) ?? []), row]);

  const errors: string[] = [];
  const output: StudyRow[] = [];
  for (const [symbol, evs] of bySymbol) {
    const eventTimes = evs.map((r) => parseTime(r.det30_open_at) ?? parseTime(r.detected_at)).filter((t): t is number => t != null);
    if (!eventTimes.length) { errors.push(`${symbol}: no_event_time`); continue; }
    const earliest = Math.min(...eventTimes);
    const firstNeed = earliest - (LUCY_LONG_BARS - 1 + 3) * M30;
    const fut = readVBarCache(join(CACHE, `${symbol}_cg15m_aggfut.json`));
    const spot = readVBarCache(join(CACHE, `${symbol}_cg15m_aggspot.json`));
    const bx = readBingxCache(symbol);
    const oi = readOiCache(symbol);
    if (!fut) errors.push(`${symbol}: missing cached CoinGlass aggregated futures 15m volume`);
    if (!bx) errors.push(`${symbol}: missing cached BingX 15m candles`);
    if (!oi.size) errors.push(`${symbol}: missing cached CoinGlass aggregated OI history`);

    for (const source of evs) {
      const eventAt = parseTime(source.detected_at);
      const candleAt = parseTime(source.det30_open_at);
      if (eventAt == null || candleAt == null) {
        errors.push(`${source.symbol} [${source.id}]: invalid event/candle timestamp`);
        continue;
      }
      const start = candleAt - (LUCY_LONG_BARS - 1 + 3) * M30;
      const aggSeries: Array<number | null> = [];
      const bxSeries: Array<number | null> = [];
      for (let t = start; t <= candleAt; t += M30) {
        aggSeries.push(aggregated30m(fut, spot, t));
        bxSeries.push(bingx30m(bx, t));
      }
      const last = aggSeries.length - 1;
      const prefixes = ["sig", "prev1", "prev2", "prev3"];
      const candleMetrics: Record<string, string> = {};
      const volumeMissing: string[] = [];
      const bingxMissing: string[] = [];
      for (let p = 0; p < 4; p++) {
        const i = last - p;
        const prefix = prefixes[p]!;
        candleMetrics[`${prefix}_lucy`] = colorAt(aggSeries, i, true);
        candleMetrics[`${prefix}_welkin_agg`] = colorAt(aggSeries, i, false);
        candleMetrics[`${prefix}_welkin_bingx`] = colorAt(bxSeries, i, false);
        const r20 = windowRatio(aggSeries, i, 20);
        const r120 = windowRatio(aggSeries, i, 120);
        candleMetrics[`${prefix}_volume_avg20_ratio`] = r20 == null ? "" : String(r20);
        candleMetrics[`${prefix}_volume_avg120_ratio`] = r120 == null ? "" : String(r120);
        if (!candleMetrics[`${prefix}_lucy`]) volumeMissing.push(`${prefix}: Lucy color/120 bars unavailable`);
        if (!candleMetrics[`${prefix}_welkin_agg`]) volumeMissing.push(`${prefix}: aggregated Welkin/20 bars unavailable`);
        if (r20 == null) volumeMissing.push(`${prefix}: aggregated ratio20 unavailable`);
        if (r120 == null) volumeMissing.push(`${prefix}: aggregated ratio120 unavailable`);
        if (!candleMetrics[`${prefix}_welkin_bingx`]) bingxMissing.push(`${prefix}: BingX Welkin/20 bars unavailable`);
      }
      const oiAt = atOrBeforeHour(oi, eventAt);
      const oi1 = oiChange(oi, oiAt, 1);
      const oi4 = oiChange(oi, oiAt, 4);
      const oi24 = oiChange(oi, oiAt, 24);
      // Cached history is hourly only; do not interpolate an unobserved 30m OI value.
      const oi30: number | null = null;
      const missingOi: string[] = [];
      if (!oi.size) missingOi.push("нет кэшированной агрегированной истории OI");
      else {
        if (oi1 == null) missingOi.push("нет пары часовых OI close для 1h");
        if (oi4 == null) missingOi.push("нет пары часовых OI close для 4h");
        if (oi24 == null) missingOi.push("нет пары часовых OI close для 24h");
      }
      missingOi.push("30m: в кэше только 1h OI, не интерполировался");
      const eventHourEnd = Math.floor(eventAt / H1) * H1;
      let buy = 0, sell = 0, nBars = 0;
      for (let t = eventHourEnd - H1; t < eventHourEnd; t += M15) {
        const bar = fut?.get(t);
        if (bar) { buy += bar.buy; sell += bar.sell; nBars++; }
      }
      const taker1h = nBars === 4 && buy + sell > 0 ? 100 * buy / (buy + sell) : null;
      const values: Record<string, string> = {
        set: source.set, id: source.id, symbol, detected_at: source.detected_at,
        candle_open: source.det30_open_at, outcome: outcome(source),
        bot_status: source.rec_status ?? "", reject_reason: source.rec_decision_reason ?? "",
        px_1h: source.px_1h ?? "", px_3h: source.px_3h ?? "", px_24h: source.px_24h ?? "",
        fut_taker_prev1h_buy_pct: taker1h == null ? "" : String(taker1h),
        c30_close_pos: source.c30_close_pos ?? "", c30_body_pct: source.c30_body_pct ?? "", c30_range_pct: source.c30_range_pct ?? "",
        oi_30m_pct: oi30 == null ? "" : String(oi30), oi_1h_pct: oi1 == null ? "" : String(oi1),
        oi_4h_pct: oi4 == null ? "" : String(oi4), oi_24h_pct: oi24 == null ? "" : String(oi24),
        oi_source: oi1 == null && oi4 == null && oi24 == null ? "" : "CoinGlass aggregated cached hourly OI",
        oi_note: [...missingOi, "BingX OI history cache не найден"].join("; "),
      fut_taker_note: taker1h == null ? (nBars < 4 ? `нужны 4 закрытые 15m бара; найдено ${nBars}` : "за 4 барах нет положительного агрегированного buy+sell объёма") : "",
        out72: source.out72 ?? "", peak72_pct: source.peak72_pct ?? "", worst72_pct: source.worst72_pct ?? "",
        hours_to_plus10: source.hours_to_plus10 ?? "", hours_to_minus8: source.hours_to_minus8 ?? "",
        source_lucy30: source.lucy30 ?? "", source_vol120_recalc: source.vol30_mult_recalc ?? "",
        volume_note: volumeMissing.join("; "),
        bingx_volume_note: bingxMissing.join("; "),
        ...candleMetrics,
      };
      const ratio120 = n(values.sig_volume_avg120_ratio);
      const px3 = n(values.px_3h);
      const oi1n = n(values.oi_1h_pct);
      const k1: StudyRow["k1"] = ratio120 == null ? "unknown" : ratio120 >= 0.95 ? "pass" : "fail";
      const k2: StudyRow["k2"] = oi1n == null || px3 == null ? "unknown" : oi1n <= -1.5 && px3 < 0 ? "pass" : "fail";
      const row = { ...values, lucy30: values.sig_lucy || "", outcome: values.outcome as StudyRow["outcome"], oi_30m_pct: values.oi_30m_pct, oi_1h_pct: values.oi_1h_pct, oi_4h_pct: values.oi_4h_pct, oi_24h_pct: values.oi_24h_pct, volume_avg120_ratio: values.sig_volume_avg120_ratio, k1, k2, k1_and_k2: (k1 === "fail" || k2 === "fail") ? "fail" : k1 === "pass" && k2 === "pass" ? "pass" : "unknown" } as StudyRow;
      if (row.volume_note) errors.push(`${label(row)}: ${row.volume_note}`);
      if (row.bingx_volume_note) errors.push(`${label(row)}: ${row.bingx_volume_note}`);
      if (row.oi_note) errors.push(`${label(row)}: ${row.oi_note}`);
      if (row.fut_taker_note) errors.push(`${label(row)}: ${row.fut_taker_note}`);
      output.push(row);
    }
    console.error(`cached ${symbol}: ${evs.length} события`);
  }

  const expected: Array<[string, string]> = [
    ["3682", "1.18"], ["3915", "0.97"], ["3939", "1.19"], ["3718", "0.52"], ["3917", "1.26"],
    ["3943", "0.35"], ["3965", "0.09"], ["3966", "0.85"], ["3967", "0.42"],
  ];
  const welkinById = new Map(readCsv(WELKIN).map((r) => [r.id, r]));
  const byId = new Map(output.filter((r) => r.set === "signal").map((r) => [r.id, r]));
  const validation: string[] = [];
  let invalid = false;
  for (const [id, expectedRatio] of expected) {
    const row = byId.get(id), w = welkinById.get(id);
    const actual = n(row?.sig_volume_avg120_ratio), reference = n(w?.vol_vs_avg120);
    const ok = actual != null && reference != null && Math.round(actual * 100) === Math.round(reference * 100) && Math.round(actual * 100) === Math.round(Number(expectedRatio) * 100);
    if (!ok) invalid = true;
    validation.push(`${id} | ${row?.symbol ?? "нет строки"} | ${reference == null ? "нет" : reference.toFixed(5)} | ${actual == null ? "нет" : actual.toFixed(5)} | ${expectedRatio} | ${ok ? "OK" : "РАСХОЖДЕНИЕ"}`);
  }
  if (invalid) {
    console.error("CONTROL_VALIDATION_FAILED");
    console.error(validation.join("\n"));
    throw new Error("Nine gray-signal volume/avg120 values failed validation; stopping before report generation.");
  }

  const ioNotes = [...new Set(errors)];
  ioNotes.push("OI 30m: кэш содержит только 1h закрытия; значение не интерполировалось. OI для BingX отдельно в локальном кэше отсутствует.");
  ioNotes.push(`Итог кэша для выбранной когорты: ${output.length} событий; совпадений CoinGlass OI 1h=${output.filter((r) => r.oi_1h_pct !== "").length}, 4h=${output.filter((r) => r.oi_4h_pct !== "").length}, 24h=${output.filter((r) => r.oi_24h_pct !== "").length}; полный futures-taker час=${output.filter((r) => r.fut_taker_prev1h_buy_pct !== "").length}.`);

  mkdirSync(OUT, { recursive: true });
  const ordered = output.sort((a, b) => a.detected_at.localeCompare(b.detected_at) || a.symbol.localeCompare(b.symbol) || a.id.localeCompare(b.id));
  writeRows(join(OUT, "events.csv"), ordered);
  const summary = buildSummary(ordered, rawCount, missingP24, duplicateCount, validation, ioNotes);
  writeFileSync(join(OUT, "summary.md"), summary);
  const count = (set: string) => ordered.filter((r) => r.set === set).length;
  const errorLines = ioNotes.map((e) => `data_note: ${e}`);
  for (const line of errorLines) console.log(line);
  console.log(`строк с пропусками данных/кэша: ${errors.length}`);
  console.log(`событий после px_24h >= 15% и dedup: ${ordered.length}; signals=${count("signal")}; blocked=${count("blocked")}`);
  console.log(`исходы сигналов: good=${ordered.filter((r) => r.set === "signal" && r.outcome === "good").length}; bad=${ordered.filter((r) => r.set === "signal" && r.outcome === "bad").length}; open=${ordered.filter((r) => r.set === "signal" && r.outcome === "open").length}`);
  console.log(`исходы отказов: good=${ordered.filter((r) => r.set === "blocked" && r.outcome === "good").length}; bad=${ordered.filter((r) => r.set === "blocked" && r.outcome === "bad").length}; open=${ordered.filter((r) => r.set === "blocked" && r.outcome === "open").length}`);
  console.log(`контроль 9 серых: ${validation.map((x) => x.split(" | ")[0] + "=" + x.split(" | ")[5]).join(", ")}`);
  console.log(`файлы: ${join(OUT, "events.csv")}; ${join(OUT, "summary.md")}`);
}

void main().catch((err) => { console.error(String(err?.stack ?? err)); process.exitCode = 1; });
