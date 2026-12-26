// Owner 2026-12-06 (PDB): show the exact values behind every rejection reason.
// Turns the stored decision metrics (entry_metrics without flowSnapshot) into
// readable "label: value" pairs. Owner-only page — technical details are fine here.
import { rejectReason } from "./reject-reasons";

const COLOUR: Record<string, string> = {
  W: "белая",
  M: "фиолетовая",
  O: "оранжевая",
  R: "красная",
  Y: "тусклая",
  A: "тусклая",
  N: "серая",
  G: "серая",
};

export const DECISION_KIND_RU: Record<string, string> = {
  rejected: "отклонён",
  blocked: "заблокирован",
  deferred: "ждёт",
  armed: "взведён",
  terminal: "отклонён",
};

const LABEL: Record<string, string> = {
  // общие
  price24h: "цена 24ч, %",
  price24hMinimumPct: "мин. рост 24ч, %",
  price1h: "цена 1ч, %",
  price3h: "цена 3ч, %",
  volMult: "объём ×",
  candleVolumeMult: "объём свечи ×",
  spotVolumeMultiplier: "спот-объём ×",
  candleVolumeUsd: "объём свечи $",
  baselineVolumeUsd: "база объёма $",
  oi30m: "OI 30м, %",
  oi1h: "OI 1ч, %",
  oi4h: "OI 4ч, %",
  fundingRate: "фандинг",
  spreadPct: "спред, %",
  maximumSpreadPct: "макс. спред, %",
  bid: "bid",
  ask: "ask",
  quoteVolume: "оборот 24ч $",
  score: "балл",
  // IB
  candleBodyPct: "тело свечи, %",
  candleCloseStrength: "сила закрытия",
  candleOpen: "open",
  candleHigh: "high",
  candleLow: "low",
  candleClose: "close",
  candleClosedAt: "закрытие свечи",
  wyckoffPhase: "фаза Вайкоффа",
  lucy30mColour: "цвет 30м",
  colours: "цвета",
  bodiesPct: "тела, %",
  volumesUsd: "объёмы $",
  seriesRisePct: "рост серии, %",
  signalCandle: "сигнальная свеча",
  rejectReasons: "все причины",
  cvd1h: "CVD 1ч",
  cvd4h: "CVD 4ч",
  // LC
  liqRatio: "доля ликвидаций",
  longLiq1h: "лонг-ликв. 1ч $",
  longLiq24h: "лонг-ликв. 24ч $",
  liqLong1h: "лонг-ликв. 1ч $",
  liqLong24h: "лонг-ликв. 24ч $",
  // ABNeon / Stealth
  colour: "цвет",
  bodyPct: "тело, %",
  lowerWickPct: "нижняя тень, %",
  entryClose: "close входа",
  candleTime: "свеча",
  candle4hAt: "4ч свеча",
  closeAt: "закрытие",
  open: "open",
  high: "high",
  low: "low",
  close: "close",
  zone: "зона",
  zoneBelow: "зона ниже",
  zoneAbove: "зона выше",
  nearestZoneAbove: "ближайшая зона выше",
  bottom: "низ",
  top: "верх",
  count: "пивотов",
  pivots: "пивотов",
  distancePct: "до зоны, %",
  lowAboveTopPct: "low над верхом зоны, %",
  sweepLow: "минимум выноса",
  stopPrice: "стоп",
  earlierBrightTime: "раньше яркая свеча",
  nextCloseAt: "след. закрытие 4ч",
  lastClosed4hAt: "посл. закрытая 4ч",
  hourPair: "пара 1ч",
  zoneTop: "верх зоны",
  zoneBottom: "низ зоны",
  r8Reason: "старая причина R8",
  legacyRangeReason: "старый метод (диапазон)",
  stealthV2: "Stealth v2",
  v4Evidence: "ABNeon v4",
  abneonDecision: "решение ABNeon",
  reason: "причина",
  status: "статус",
  oi15mGate: "OI 15м",
  source: "источник",
  cycles: "циклов",
  movePct: "движение, %",
  requiredMovePct: "нужно движение, %",
  firstPrice: "цена в начале",
  lastPrice: "цена сейчас",
  triggerCandleTime: "триггерная свеча",
  bars: "баров",
  available: "данные есть",
  ageMin: "возраст, мин",
  price24hPct: "цена 24ч, %",
  price24hChange: "цена 24ч, %",
  priceAtDecision: "цена при решении",
  priceNow: "цена сейчас",
  livePrice: "цена сейчас",
  longLiq1hAtDetect: "лонг-ликв. 1ч $ (детект)",
  longLiq24hAtDetect: "лонг-ликв. 24ч $ (детект)",
  cascadeCandleTime: "свеча каскада",
  capturedAt: "снято",
  volumeMultiplier30m: "объём 30м ×",
  volumeMultiplier4h: "объём 4ч ×",
  maxVolumeMultiplier30m: "макс. объём 30м ×",
  maxVolumeMultiplier4h: "макс. объём 4ч ×",
  minimumVolumeMultiplier: "мин. объём ×",
  requiredVolumeMultiplier: "нужен объём ×",
  priceChange30m: "цена 30м, %",
  priceChange4h: "цена 4ч, %",
  minimumPriceChange30mPct: "мин. цена 30м, %",
  spotRatio: "спот ×",
  futuresRatio: "фьючерсы ×",
  candleOpenTime: "свеча",
  candleOpenAt: "свеча",
  avg120Usd: "средний объём $",
  volumeUsd: "объём $",
  spotCvd1h: "спот CVD 1ч",
  takerNetUsd: "тейкер нетто $",
  oneHourVolumeRatio: "объём 1ч ×",
  oi4hAtBreakout: "OI 4ч на пробое, %",
  oi15mPct: "OI 15м, %",
  triggerCandleAt: "триггерная свеча",
  quoteVol24h: "оборот 24ч $",
  spotVolMcapPct: "спот-объём / капа, %",
  spotMcapPct: "спот-объём / капа, %",
  marketCapUsd: "капитализация $",
  spotVol24hUsd: "спот-объём 24ч $",
  liqOrdersUsd15m: "ликвидации 15м $",
  liqOrdersCount15m: "ликвидаций 15м",
  testLow: "минимум теста",
  testTime: "время теста",
  touchColours: "цвета касания",
  buyerCandleTime: "свеча покупателя",
  buyerCloseAt: "закрытие свечи покупателя",
  entryAboveTopPct: "вход над зоной, %",
  hoursFromTestLow: "часов от минимума",
  sweepTime: "время выноса",
  sweepType: "тип выноса",
  entryKind: "тип входа",
  levelTop: "верх уровня",
  levelBottom: "низ уровня",
  levelPivots: "пивотов уровня",
  prevClose: "пред. close",
  detectedAt: "обнаружено",
  volumeColour: "цвет объёма",
  nextZoneTop: "верх след. зоны",
  nextZoneBottom: "низ след. зоны",
  rangeDeviation: "отклонение диапазона",
  minRangePct: "мин. диапазон, %",
  minReboundBodyPct: "мин. тело отскока, %",
  reboundCandleBodyPct: "тело отскока, %",
  detectionCandleBodyPct: "тело свечи детекта, %",
  detectionCandleRangePct: "диапазон свечи детекта, %",
  detectionCandleLowerWickPct: "нижняя тень детекта, %",
  peakBarLongLiqUsd: "ликв. в пиковом баре $",
  reboundLongLiqUsd: "ликв. на отскоке $",
  lastHourLongLiqUsd: "ликв. за посл. час $",
  spikeHourLongLiqUsd: "ликв. в час всплеска $",
  reboundToPeakBarPct: "отскок / пик, %",
  maxReboundToPeakBarPct: "макс. отскок / пик, %",
  lastHourToSpikeHourPct: "посл. час / всплеск, %",
  maxLastHourToSpikeHourPct: "макс. посл. час / всплеск, %",
  interval: "таймфрейм",
  tf: "таймфрейм",
};

const SKIP = new Set([
  "takerBackfill",
  "prescanCycles",
  "candles",
  "candleTimes",
  "h4ZoneChecks",
  "components",
  "version",
  "missingReasons",
  "detectorEvidence",
  "volumeEvidence",
  "persistedStatus",
  "frozenLevel",
  "armCandleTime",
  "detectorReason",
  "liqCacheAgeMs",
  "liqCacheStale",
  "oi30mSource",
  "oi30mDecision",
  "decisionPasses",
  "liveDecisionPasses",
  "liveFireEnabled",
  "liqRatioAbove015Shadow",
  "pass",
  "observedAt",
  "cvd15m",
  "cvd30m",
  "lucy30mReason",
  "lucy30mVolAvg120",
  "crowdLongPct",
  "futTakerNetBuyPct",
  "wyckoffReason",
]);

const TIME_KEYS = /(At|Time|Candle|closeAt)$/;

function fmtNum(n: number): string {
  const a = Math.abs(n);
  if (a >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (a >= 1e6) return `${(n / 1e6).toFixed(2)}M`;
  if (a >= 1e4) return `${(n / 1e3).toFixed(1)}K`;
  if (a >= 100) return n.toFixed(1);
  if (a >= 1) return String(Math.round(n * 100) / 100);
  if (a === 0) return "0";
  return Number(n.toPrecision(4)).toString();
}

function fmtTime(v: unknown): string | null {
  const ms =
    typeof v === "number" && v > 1e12
      ? v
      : typeof v === "string" && /^\d{4}-\d\d-\d\dT/.test(v)
        ? Date.parse(v)
        : NaN;
  if (!Number.isFinite(ms)) return null;
  return new Date(ms).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function fmtColours(v: unknown): string | null {
  if (typeof v === "string" && /^[WMORYANG]{1,8}$/.test(v))
    return v
      .split("")
      .map((c) => COLOUR[c] ?? c)
      .join(", ");
  if (
    Array.isArray(v) &&
    v.every((c) => typeof c === "string" && c.length === 1)
  )
    return (v as string[]).map((c) => COLOUR[c] ?? c).join(", ");
  return null;
}

function fmtValue(key: string, v: unknown): string | null {
  if (v === null || v === undefined || v === "") return null;
  if (
    (key === "reason" || key === "r8Reason" || key === "legacyRangeReason") &&
    typeof v === "string"
  )
    return rejectReason(v).text;
  if (key === "rejectReasons" && Array.isArray(v))
    return v
      .map((x) => (typeof x === "string" ? rejectReason(x).text : String(x)))
      .join(" · ");
  if (
    key === "colour" ||
    key === "colours" ||
    key === "hourPair" ||
    key === "lucy30mColour"
  ) {
    const c = fmtColours(v);
    if (c) return c;
  }
  if (TIME_KEYS.test(key)) {
    const t = fmtTime(v);
    if (t) return t;
  }
  if (typeof v === "boolean") return v ? "да" : "нет";
  if (typeof v === "number") return Number.isFinite(v) ? fmtNum(v) : null;
  if (typeof v === "string") return v;
  if (Array.isArray(v)) {
    const parts = v
      .map((x) =>
        typeof x === "number" ? fmtNum(x) : typeof x === "string" ? x : null,
      )
      .filter((x): x is string => x != null);
    return parts.length ? parts.join(" · ") : null;
  }
  return null;
}

export interface DetailItem {
  label: string;
  value: string;
}

function walk(
  obj: Record<string, unknown>,
  prefix: string,
  out: DetailItem[],
  depth: number,
) {
  for (const [k, v] of Object.entries(obj)) {
    if (SKIP.has(k) || k.includes("_")) continue;
    const label = prefix ? `${prefix} → ${LABEL[k] ?? k}` : (LABEL[k] ?? k);
    if (v && typeof v === "object" && !Array.isArray(v)) {
      if (depth < 3) walk(v as Record<string, unknown>, label, out, depth + 1);
      continue;
    }
    const s = fmtValue(k, v);
    if (s != null) out.push({ label, value: s });
  }
}

export function rejectDetails(details: unknown): DetailItem[] {
  if (!details || typeof details !== "object") return [];
  const out: DetailItem[] = [];
  walk(details as Record<string, unknown>, "", out, 0);
  const seen = new Set<string>();
  return out.filter((d) => {
    const k = `${d.label}=${d.value}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
