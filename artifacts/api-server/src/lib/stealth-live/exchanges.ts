/**
 * Stealth live (owner 2026-12-20): exchange adapters — instrument discovery, public trade WebSocket and REST order
 * book for every exchange reachable from the Replit server. Binance and Bybit refuse US servers (HTTP 451 / 403,
 * benchmark 2026-12-20): they come only through CoinGlass aggregates (cg-minute.ts).
 *
 * Every adapter is isolated: a failing exchange is shown in the dashboard status and never stops the others.
 * Coins are the BingX USDT perpetuals (the bot trades there); each exchange is matched by base asset.
 * Quantities are returned in coins (contract multipliers applied), prices in USD (KRW converted for Upbit).
 */
import { gunzipSync, inflateRawSync } from "node:zlib";
import { cpu } from "./cpu.js";

export type Market = "spot" | "fut";
export type ExId =
  | "bingx"
  | "okx"
  | "bitget"
  | "gate"
  | "mexc"
  | "kucoin"
  | "kraken"
  | "coinbase"
  | "binanceus"
  | "cryptocom"
  | "upbit"
  // Owner 2026-12-22: every exchange where the coin trades — added HTX, Bitfinex, Bitstamp, BitMart, Bithumb, Hyperliquid.
  | "htx"
  | "bitfinex"
  | "bitstamp"
  | "bitmart"
  | "bithumb"
  | "hyperliquid";

export interface Inst {
  ex: ExId;
  market: Market;
  coin: string;
  sym: string;
  /** Coins per contract (1 for spot and coin-margined quantities). */
  mult: number;
  quote: "USDT" | "USD" | "USDC" | "KRW";
}

export interface Trade {
  ts: number;
  price: number;
  qty: number;
  buy: boolean;
}

export type Level = [number, number];
export interface Depth {
  bids: Level[];
  asks: Level[];
}

export interface WsSpec {
  /** Static URL or a resolver (KuCoin needs a token). */
  url: () => Promise<string>;
  /** Max symbols per connection. */
  perConn: number;
  /** Messages to send after open, for the given symbols. */
  subscribe: (syms: string[]) => string[];
  /** Application ping. */
  ping?: { msg: () => string; everyMs: number };
  /** Parses one frame; calls emit for each trade; returns a reply to send (heartbeats) or null. */
  parse: (
    data: string | Buffer,
    emit: (sym: string, t: Trade) => void,
  ) => string | null;
  /** Delay after open before subscribing (Crypto.com asks for 1 s). */
  openDelayMs?: number;
  /** A parser per connection, for feeds whose messages refer to per-connection channel ids (Bitfinex). */
  newParser?: () => WsSpec["parse"];
}

export interface Adapter {
  ex: ExId;
  market: Market;
  discover: (coins: Set<string>) => Promise<Inst[]>;
  ws: WsSpec;
  depth: (inst: Inst) => Promise<Depth | null>;
}

const UA = {
  "User-Agent": "Mozilla/5.0 altbullet-stealth-live",
  Accept: "application/json",
};

export async function getJson(
  url: string,
  init: RequestInit = {},
  timeoutMs = 12_000,
): Promise<unknown> {
  const res = await fetch(url, {
    ...init,
    headers: { ...UA, ...((init.headers as Record<string, string>) ?? {}) },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url.split("?")[0]}`);
  const body = await res.text();
  return cpu(
    `rest-json:${new URL(url).hostname}`,
    () => JSON.parse(body) as unknown,
  );
}

type J = Record<string, unknown>;
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const obj = (v: unknown): J => (v && typeof v === "object" ? (v as J) : {});
const num = (v: unknown): number => {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : NaN;
};
const str = (v: unknown): string =>
  typeof v === "string" ? v : v == null ? "" : String(v);

/** [[p,q,...]] or [{p,s}] → [[p,q]] with multiplier, positive quantities only. */
function levels(v: unknown, mult = 1, pKey = "p", qKey = "s"): Level[] {
  const out: Level[] = [];
  for (const l of arr(v)) {
    let p: number;
    let q: number;
    if (Array.isArray(l)) {
      p = num(l[0]);
      q = num(l[1]);
    } else {
      const o = obj(l);
      p = num(o[pKey]);
      q = num(o[qKey]);
    }
    if (p > 0 && q > 0) out.push([p, q * mult]);
  }
  return out;
}

const text = (d: string | Buffer): string =>
  typeof d === "string" ? d : d.toString("utf8");
const gunzipText = (d: string | Buffer): string => {
  if (typeof d === "string") return d;
  return d[0] === 0x1f && d[1] === 0x8b
    ? gunzipSync(d).toString("utf8")
    : d.toString("utf8");
};
const parseJson = (s: string): J | unknown[] | null => {
  if (!s || (s[0] !== "{" && s[0] !== "[")) return null;
  try {
    return JSON.parse(s) as J | unknown[];
  } catch {
    return null;
  }
};
const chunks = <T>(a: T[], n: number): T[][] => {
  const out: T[][] = [];
  for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n));
  return out;
};
const fixed = (u: string) => async () => u;
let idSeq = 1;
const nextId = () => String(idSeq++);

/** KRW per USD (Upbit KRW-USDT last trade), updated by the Upbit adapter and a REST refresh. */
let krwPerUsd = 0;
export function setKrwPerUsd(v: number): void {
  if (v > 100) krwPerUsd = v;
}
export async function refreshKrwRate(): Promise<void> {
  try {
    const j = arr(
      await getJson("https://api.upbit.com/v1/ticker?markets=KRW-USDT"),
    );
    setKrwPerUsd(num(obj(j[0]).trade_price));
  } catch {
    /* kept from the stream */
  }
}

// ───────────────────────────────────────────────────────────────── BingX
const bingxFut: Adapter = {
  ex: "bingx",
  market: "fut",
  async discover(coins) {
    const j = obj(
      await getJson(
        "https://open-api.bingx.com/openApi/swap/v2/quote/contracts",
      ),
    );
    return arr(j.data)
      .map(obj)
      .filter(
        (x) =>
          str(x.symbol).endsWith("-USDT") &&
          (x.status === undefined || num(x.status) === 1),
      )
      .map((x) => ({ coin: str(x.symbol).slice(0, -5), sym: str(x.symbol) }))
      .filter((x) => coins.has(x.coin))
      .map(
        (x) =>
          ({
            ex: "bingx",
            market: "fut",
            coin: x.coin,
            sym: x.sym,
            mult: 1,
            quote: "USDT",
          }) as Inst,
      );
  },
  ws: {
    url: fixed("wss://open-api-swap.bingx.com/swap-market"),
    perConn: 150,
    subscribe: (syms) =>
      syms.map((s) =>
        JSON.stringify({
          id: nextId(),
          reqType: "sub",
          dataType: `${s}@trade`,
        }),
      ),
    parse(d, emit) {
      const s = gunzipText(d);
      if (s === "Ping") return "Pong";
      const j = parseJson(s);
      if (!j || Array.isArray(j)) return null;
      if ("ping" in j) return JSON.stringify({ pong: j.ping, time: j.time });
      const dt = str(j.dataType);
      if (!dt.endsWith("@trade")) return null;
      const sym = dt.slice(0, -6);
      for (const t of Array.isArray(j.data) ? j.data : [j.data]) {
        const o = obj(t);
        const price = num(o.p);
        const qty = num(o.q);
        if (price > 0 && qty > 0)
          emit(sym, {
            ts: num(o.T) || Date.now(),
            price,
            qty,
            buy: o.m !== true,
          });
      }
      return null;
    },
  },
  async depth(inst) {
    const j = obj(
      await getJson(
        `https://open-api.bingx.com/openApi/swap/v2/quote/depth?symbol=${inst.sym}&limit=1000`,
      ),
    );
    const d = obj(j.data);
    return { bids: levels(d.bids), asks: levels(d.asks) };
  },
};

const bingxSpot: Adapter = {
  ex: "bingx",
  market: "spot",
  async discover(coins) {
    const j = obj(
      await getJson(
        "https://open-api.bingx.com/openApi/spot/v1/common/symbols",
      ),
    );
    return arr(obj(j.data).symbols)
      .map(obj)
      .filter(
        (x) =>
          str(x.symbol).endsWith("-USDT") &&
          (x.status === undefined || num(x.status) === 1),
      )
      .map((x) => ({ coin: str(x.symbol).slice(0, -5), sym: str(x.symbol) }))
      .filter((x) => coins.has(x.coin))
      .map(
        (x) =>
          ({
            ex: "bingx",
            market: "spot",
            coin: x.coin,
            sym: x.sym,
            mult: 1,
            quote: "USDT",
          }) as Inst,
      );
  },
  ws: {
    url: fixed("wss://open-api-ws.bingx.com/market"),
    perConn: 150,
    subscribe: (syms) =>
      syms.map((s) =>
        JSON.stringify({
          id: nextId(),
          reqType: "sub",
          dataType: `${s}@trade`,
        }),
      ),
    parse(d, emit) {
      const s = gunzipText(d);
      if (s === "Ping" || s === "ping") return "Pong";
      const j = parseJson(s);
      if (!j || Array.isArray(j)) return null;
      if ("ping" in j) return JSON.stringify({ pong: j.ping, time: j.time });
      const dt = str(j.dataType);
      if (!dt.endsWith("@trade")) return null;
      const sym = dt.slice(0, -6);
      for (const t of Array.isArray(j.data) ? j.data : [j.data]) {
        const o = obj(t);
        const price = num(o.p);
        const qty = num(o.q);
        if (price > 0 && qty > 0)
          emit(sym, {
            ts: num(o.T) || Date.now(),
            price,
            qty,
            buy: o.m !== true,
          });
      }
      return null;
    },
  },
  async depth(inst) {
    const j = obj(
      await getJson(
        `https://open-api.bingx.com/openApi/spot/v1/market/depth?symbol=${inst.sym}&limit=1000`,
      ),
    );
    const d = obj(j.data);
    return { bids: levels(d.bids), asks: levels(d.asks) };
  },
};

// ───────────────────────────────────────────────────────────────── OKX
function okxAdapter(market: Market): Adapter {
  return {
    ex: "okx",
    market,
    async discover(coins) {
      const t = market === "fut" ? "SWAP" : "SPOT";
      const j = obj(
        await getJson(
          `https://www.okx.com/api/v5/public/instruments?instType=${t}`,
        ),
      );
      const out: Inst[] = [];
      for (const x of arr(j.data).map(obj)) {
        if (x.state !== "live") continue;
        if (market === "fut") {
          if (x.settleCcy !== "USDT") continue;
          const coin = str(x.ctValCcy) || str(x.instId).split("-")[0]!;
          if (coins.has(coin))
            out.push({
              ex: "okx",
              market,
              coin,
              sym: str(x.instId),
              mult: num(x.ctVal) || 1,
              quote: "USDT",
            });
        } else {
          if (x.quoteCcy !== "USDT") continue;
          const coin = str(x.baseCcy);
          if (coins.has(coin))
            out.push({
              ex: "okx",
              market,
              coin,
              sym: str(x.instId),
              mult: 1,
              quote: "USDT",
            });
        }
      }
      return out;
    },
    ws: {
      url: fixed("wss://ws.okx.com:8443/ws/v5/public"),
      perConn: 200,
      subscribe: (syms) =>
        chunks(syms, 50).map((c) =>
          JSON.stringify({
            op: "subscribe",
            args: c.map((s) => ({ channel: "trades", instId: s })),
          }),
        ),
      ping: { msg: () => "ping", everyMs: 25_000 },
      parse(d, emit) {
        const j = parseJson(text(d));
        if (!j || Array.isArray(j)) return null;
        if (obj(j.arg).channel !== "trades") return null;
        for (const t of arr(j.data).map(obj)) {
          const price = num(t.px);
          const qty = num(t.sz);
          if (price > 0 && qty > 0)
            emit(str(t.instId), {
              ts: num(t.ts),
              price,
              qty,
              buy: t.side === "buy",
            });
        }
        return null;
      },
    },
    async depth(inst) {
      const j = obj(
        await getJson(
          `https://www.okx.com/api/v5/market/books-full?instId=${inst.sym}&sz=1000`,
        ),
      );
      const d = obj(arr(j.data)[0]);
      return {
        bids: levels(d.bids, inst.mult),
        asks: levels(d.asks, inst.mult),
      };
    },
  };
}

// ───────────────────────────────────────────────────────────────── Bitget
function bitgetAdapter(market: Market): Adapter {
  const instType = market === "fut" ? "USDT-FUTURES" : "SPOT";
  return {
    ex: "bitget",
    market,
    async discover(coins) {
      const url =
        market === "fut"
          ? "https://api.bitget.com/api/v2/mix/market/contracts?productType=USDT-FUTURES"
          : "https://api.bitget.com/api/v2/spot/public/symbols";
      const j = obj(await getJson(url));
      return arr(j.data)
        .map(obj)
        .filter((x) => x.quoteCoin === "USDT")
        .filter((x) =>
          market === "fut"
            ? (x.symbolStatus ?? "normal") === "normal"
            : (x.status ?? "online") === "online",
        )
        .filter((x) => coins.has(str(x.baseCoin)))
        .map(
          (x) =>
            ({
              ex: "bitget",
              market,
              coin: str(x.baseCoin),
              sym: str(x.symbol),
              mult: 1,
              quote: "USDT",
            }) as Inst,
        );
    },
    ws: {
      url: fixed("wss://ws.bitget.com/v2/ws/public"),
      perConn: 200,
      subscribe: (syms) =>
        chunks(syms, 50).map((c) =>
          JSON.stringify({
            op: "subscribe",
            args: c.map((s) => ({ instType, channel: "trade", instId: s })),
          }),
        ),
      ping: { msg: () => "ping", everyMs: 30_000 },
      parse(d, emit) {
        const j = parseJson(text(d));
        if (!j || Array.isArray(j)) return null;
        const a = obj(j.arg);
        if (a.channel !== "trade" || j.action === "snapshot") return null;
        const sym = str(a.instId);
        for (const t of arr(j.data).map(obj)) {
          const price = num(t.price);
          const qty = num(t.size);
          if (price > 0 && qty > 0)
            emit(sym, { ts: num(t.ts), price, qty, buy: t.side === "buy" });
        }
        return null;
      },
    },
    async depth(inst) {
      const url =
        market === "fut"
          ? `https://api.bitget.com/api/v2/mix/market/merge-depth?symbol=${inst.sym}&productType=usdt-futures&precision=scale0&limit=max`
          : `https://api.bitget.com/api/v2/spot/market/orderbook?symbol=${inst.sym}&type=step0&limit=150`;
      const d = obj(obj(await getJson(url)).data);
      return { bids: levels(d.bids), asks: levels(d.asks) };
    },
  };
}

// ───────────────────────────────────────────────────────────────── Gate
function gateAdapter(market: Market): Adapter {
  return {
    ex: "gate",
    market,
    async discover(coins) {
      if (market === "fut") {
        const j = arr(
          await getJson("https://api.gateio.ws/api/v4/futures/usdt/contracts"),
        );
        return j
          .map(obj)
          .filter((x) => !x.in_delisting)
          .map((x) => ({ x, coin: str(x.name).replace(/_USDT$/, "") }))
          .filter(({ coin }) => coins.has(coin))
          .map(
            ({ x, coin }) =>
              ({
                ex: "gate",
                market,
                coin,
                sym: str(x.name),
                mult: num(x.quanto_multiplier) || 1,
                quote: "USDT",
              }) as Inst,
          );
      }
      const j = arr(
        await getJson("https://api.gateio.ws/api/v4/spot/currency_pairs"),
      );
      return j
        .map(obj)
        .filter(
          (x) =>
            x.quote === "USDT" &&
            x.trade_status === "tradable" &&
            coins.has(str(x.base)),
        )
        .map(
          (x) =>
            ({
              ex: "gate",
              market,
              coin: str(x.base),
              sym: str(x.id),
              mult: 1,
              quote: "USDT",
            }) as Inst,
        );
    },
    ws: {
      url: fixed(
        market === "fut"
          ? "wss://fx-ws.gateio.ws/v4/ws/usdt"
          : "wss://api.gateio.ws/ws/v4/",
      ),
      perConn: 200,
      subscribe: (syms) =>
        chunks(syms, 100).map((c) =>
          JSON.stringify({
            time: Math.floor(Date.now() / 1000),
            channel: market === "fut" ? "futures.trades" : "spot.trades",
            event: "subscribe",
            payload: c,
          }),
        ),
      ping: {
        msg: () =>
          JSON.stringify({
            time: Math.floor(Date.now() / 1000),
            channel: market === "fut" ? "futures.ping" : "spot.ping",
          }),
        everyMs: 20_000,
      },
      parse(d, emit) {
        const j = parseJson(text(d));
        if (!j || Array.isArray(j) || j.event !== "update") return null;
        const ch = str(j.channel);
        if (!ch.endsWith(".trades")) return null;
        const r = j.result;
        for (const t of (Array.isArray(r) ? r : [r]).map(obj)) {
          const price = num(t.price);
          if (market === "fut") {
            const size = num(t.size);
            if (price > 0 && size !== 0 && Number.isFinite(size))
              emit(str(t.contract), {
                ts: num(t.create_time_ms) || Date.now(),
                price,
                qty: Math.abs(size),
                buy: size > 0,
              });
          } else {
            const qty = num(t.amount);
            if (price > 0 && qty > 0)
              emit(str(t.currency_pair), {
                ts: Math.floor(num(t.create_time_ms)) || Date.now(),
                price,
                qty,
                buy: t.side === "buy",
              });
          }
        }
        return null;
      },
    },
    async depth(inst) {
      if (market === "fut") {
        const d = obj(
          await getJson(
            `https://api.gateio.ws/api/v4/futures/usdt/order_book?contract=${inst.sym}&limit=300`,
          ),
        );
        return {
          bids: levels(d.bids, inst.mult),
          asks: levels(d.asks, inst.mult),
        };
      }
      let d: J;
      try {
        d = obj(
          await getJson(
            `https://api.gateio.ws/api/v4/spot/order_book?currency_pair=${inst.sym}&limit=1000`,
          ),
        );
      } catch {
        d = obj(
          await getJson(
            `https://api.gateio.ws/api/v4/spot/order_book?currency_pair=${inst.sym}&limit=100`,
          ),
        );
      }
      return { bids: levels(d.bids), asks: levels(d.asks) };
    },
  };
}

// ───────────────────────────────────────────────────────────────── MEXC
/** Minimal protobuf reader for MEXC spot push frames (PushDataV3ApiWrapper → publicAggreDeals = 314). */
function pbVarint(b: Buffer, i: number): [number, number] {
  let r = 0;
  let s = 1;
  for (;;) {
    const c = b[i++];
    if (c === undefined) return [r, i];
    r += (c & 0x7f) * s;
    s *= 128;
    if (c < 128) return [r, i];
  }
}
function pbFields(b: Buffer): { f: number; v: number | Buffer }[] {
  const out: { f: number; v: number | Buffer }[] = [];
  let i = 0;
  while (i < b.length) {
    const [k, i1] = pbVarint(b, i);
    i = i1;
    const f = Math.floor(k / 8);
    const w = k & 7;
    if (w === 0) {
      const [v, i2] = pbVarint(b, i);
      i = i2;
      out.push({ f, v });
    } else if (w === 2) {
      const [l, i2] = pbVarint(b, i);
      out.push({ f, v: b.subarray(i2, i2 + l) });
      i = i2 + l;
    } else if (w === 1) {
      i += 8;
    } else if (w === 5) {
      i += 4;
    } else return out;
  }
  return out;
}
export function parseMexcSpotDeals(
  b: Buffer,
): { sym: string; trades: Trade[] } | null {
  let sym = "";
  let deals: Buffer | null = null;
  for (const x of pbFields(b)) {
    if (x.f === 3 && Buffer.isBuffer(x.v)) sym = x.v.toString("utf8");
    if (x.f === 314 && Buffer.isBuffer(x.v)) deals = x.v;
  }
  if (!deals || !sym) return null;
  const trades: Trade[] = [];
  for (const x of pbFields(deals)) {
    if (x.f !== 1 || !Buffer.isBuffer(x.v)) continue;
    let price = NaN;
    let qty = NaN;
    let type = 0;
    let ts = 0;
    for (const y of pbFields(x.v)) {
      if (y.f === 1 && Buffer.isBuffer(y.v))
        price = Number(y.v.toString("utf8"));
      else if (y.f === 2 && Buffer.isBuffer(y.v))
        qty = Number(y.v.toString("utf8"));
      else if (y.f === 3 && typeof y.v === "number") type = y.v;
      else if (y.f === 4 && typeof y.v === "number") ts = y.v;
    }
    if (price > 0 && qty > 0)
      trades.push({ ts: ts || Date.now(), price, qty, buy: type === 1 });
  }
  return { sym, trades };
}

const mexcFut: Adapter = {
  ex: "mexc",
  market: "fut",
  async discover(coins) {
    const j = obj(
      await getJson("https://contract.mexc.com/api/v1/contract/detail"),
    );
    const data = Array.isArray(j.data) ? j.data : [j.data];
    return data
      .map(obj)
      .filter(
        (x) =>
          x.quoteCoin === "USDT" &&
          (x.settleCoin ?? "USDT") === "USDT" &&
          num(x.state ?? 0) === 0,
      )
      .filter((x) => coins.has(str(x.baseCoin)))
      .map(
        (x) =>
          ({
            ex: "mexc",
            market: "fut",
            coin: str(x.baseCoin),
            sym: str(x.symbol),
            mult: num(x.contractSize) || 1,
            quote: "USDT",
          }) as Inst,
      );
  },
  ws: {
    url: fixed("wss://contract.mexc.com/edge"),
    perConn: 100,
    subscribe: (syms) =>
      syms.map((s) =>
        JSON.stringify({ method: "sub.deal", param: { symbol: s } }),
      ),
    ping: { msg: () => JSON.stringify({ method: "ping" }), everyMs: 15_000 },
    parse(d, emit) {
      const j = parseJson(text(d));
      if (!j || Array.isArray(j) || j.channel !== "push.deal") return null;
      const sym = str(j.symbol);
      for (const t of (Array.isArray(j.data) ? j.data : [j.data]).map(obj)) {
        const price = num(t.p);
        const qty = num(t.v);
        if (price > 0 && qty > 0)
          emit(sym, {
            ts: num(t.t) || Date.now(),
            price,
            qty,
            buy: num(t.T) === 1,
          });
      }
      return null;
    },
  },
  async depth(inst) {
    const d = obj(
      obj(
        await getJson(
          `https://contract.mexc.com/api/v1/contract/depth/${inst.sym}?limit=1000`,
        ),
      ).data,
    );
    return { bids: levels(d.bids, inst.mult), asks: levels(d.asks, inst.mult) };
  },
};

const mexcSpot: Adapter = {
  ex: "mexc",
  market: "spot",
  async discover(coins) {
    const j = obj(await getJson("https://api.mexc.com/api/v3/exchangeInfo"));
    return arr(j.symbols)
      .map(obj)
      .filter(
        (x) =>
          x.quoteAsset === "USDT" &&
          ["1", "ENABLED", "TRADING"].includes(str(x.status)) &&
          coins.has(str(x.baseAsset)),
      )
      .map(
        (x) =>
          ({
            ex: "mexc",
            market: "spot",
            coin: str(x.baseAsset),
            sym: str(x.symbol),
            mult: 1,
            quote: "USDT",
          }) as Inst,
      );
  },
  ws: {
    url: fixed("wss://wbs-api.mexc.com/ws"),
    // MEXC spot: at most 30 subscriptions per connection.
    perConn: 30,
    subscribe: (syms) => [
      JSON.stringify({
        method: "SUBSCRIPTION",
        params: syms.map((s) => `spot@public.aggre.deals.v3.api.pb@100ms@${s}`),
      }),
    ],
    ping: { msg: () => JSON.stringify({ method: "PING" }), everyMs: 20_000 },
    parse(d, emit) {
      if (typeof d === "string") return null;
      const r = parseMexcSpotDeals(d);
      if (r) for (const t of r.trades) emit(r.sym, t);
      return null;
    },
  },
  async depth(inst) {
    const d = obj(
      await getJson(
        `https://api.mexc.com/api/v3/depth?symbol=${inst.sym}&limit=1000`,
      ),
    );
    return { bids: levels(d.bids), asks: levels(d.asks) };
  },
};

// ───────────────────────────────────────────────────────────────── KuCoin
async function kucoinUrl(base: string): Promise<string> {
  const j = obj(
    await getJson(`${base}/api/v1/bullet-public`, { method: "POST" }),
  );
  const d = obj(j.data);
  const srv = obj(arr(d.instanceServers)[0]);
  return `${str(srv.endpoint)}?token=${str(d.token)}&connectId=${Date.now()}${nextId()}`;
}
function kucoinAdapter(market: Market): Adapter {
  const rest =
    market === "fut"
      ? "https://api-futures.kucoin.com"
      : "https://api.kucoin.com";
  return {
    ex: "kucoin",
    market,
    async discover(coins) {
      if (market === "fut") {
        const j = obj(await getJson(`${rest}/api/v1/contracts/active`));
        return arr(j.data)
          .map(obj)
          .filter(
            (x) =>
              x.quoteCurrency === "USDT" &&
              x.isInverse !== true &&
              str(x.symbol).endsWith("USDTM"),
          )
          .map((x) => ({
            x,
            coin: str(x.baseCurrency) === "XBT" ? "BTC" : str(x.baseCurrency),
          }))
          .filter(({ coin }) => coins.has(coin))
          .map(
            ({ x, coin }) =>
              ({
                ex: "kucoin",
                market,
                coin,
                sym: str(x.symbol),
                mult: num(x.multiplier) || 1,
                quote: "USDT",
              }) as Inst,
          );
      }
      const j = obj(await getJson(`${rest}/api/v2/symbols`));
      return arr(j.data)
        .map(obj)
        .filter(
          (x) =>
            x.quoteCurrency === "USDT" &&
            x.enableTrading !== false &&
            coins.has(str(x.baseCurrency)),
        )
        .map(
          (x) =>
            ({
              ex: "kucoin",
              market,
              coin: str(x.baseCurrency),
              sym: str(x.symbol),
              mult: 1,
              quote: "USDT",
            }) as Inst,
        );
    },
    ws: {
      url: () => kucoinUrl(rest),
      perConn: 100,
      subscribe: (syms) =>
        market === "fut"
          ? syms.map((s) =>
              JSON.stringify({
                id: nextId(),
                type: "subscribe",
                topic: `/contractMarket/execution:${s}`,
                response: true,
              }),
            )
          : chunks(syms, 50).map((c) =>
              JSON.stringify({
                id: nextId(),
                type: "subscribe",
                topic: `/market/match:${c.join(",")}`,
                response: true,
              }),
            ),
      ping: {
        msg: () => JSON.stringify({ id: nextId(), type: "ping" }),
        everyMs: 18_000,
      },
      parse(d, emit) {
        const j = parseJson(text(d));
        if (!j || Array.isArray(j) || j.type !== "message") return null;
        const t = obj(j.data);
        const price = num(t.price);
        const qty = num(t.size);
        const ts = num(t.ts ?? t.time);
        // KuCoin times are ns (spot) or ms (futures).
        const ms =
          ts > 1e15 ? Math.floor(ts / 1e6) : ts > 1e12 ? ts : Date.now();
        if (price > 0 && qty > 0)
          emit(str(t.symbol), { ts: ms, price, qty, buy: t.side === "buy" });
        return null;
      },
    },
    async depth(inst) {
      const url =
        market === "fut"
          ? `${rest}/api/v1/level2/depth100?symbol=${inst.sym}`
          : `${rest}/api/v1/market/orderbook/level2_100?symbol=${inst.sym}`;
      const d = obj(obj(await getJson(url)).data);
      return {
        bids: levels(d.bids, inst.mult),
        asks: levels(d.asks, inst.mult),
      };
    },
  };
}

// ───────────────────────────────────────────────────────────────── Kraken
const krakenBase = (b: string) =>
  b === "XBT" ? "BTC" : b === "XDG" ? "DOGE" : b;
const krakenSpot: Adapter = {
  ex: "kraken",
  market: "spot",
  async discover(coins) {
    const j = obj(
      obj(await getJson("https://api.kraken.com/0/public/AssetPairs")).result,
    );
    const best = new Map<string, Inst>();
    for (const [, v] of Object.entries(j)) {
      const x = obj(v);
      const ws = str(x.wsname);
      if (
        !ws.includes("/") ||
        x.status === "cancel_only" ||
        x.status === "delisted"
      )
        continue;
      const [b, q] = ws.split("/");
      const coin = krakenBase(b!);
      if (!coins.has(coin) || !(q === "USD" || q === "USDT")) continue;
      const inst: Inst = {
        ex: "kraken",
        market: "spot",
        coin,
        sym: `${coin}/${q}`,
        mult: 1,
        quote: q as "USD" | "USDT",
      };
      if (!best.has(coin) || q === "USD") best.set(coin, inst);
    }
    return [...best.values()];
  },
  ws: {
    url: fixed("wss://ws.kraken.com/v2"),
    perConn: 200,
    subscribe: (syms) =>
      chunks(syms, 100).map((c) =>
        JSON.stringify({
          method: "subscribe",
          params: { channel: "trade", symbol: c },
        }),
      ),
    ping: { msg: () => JSON.stringify({ method: "ping" }), everyMs: 30_000 },
    parse(d, emit) {
      const j = parseJson(text(d));
      if (
        !j ||
        Array.isArray(j) ||
        j.channel !== "trade" ||
        j.type !== "update"
      )
        return null;
      for (const t of arr(j.data).map(obj)) {
        const price = num(t.price);
        const qty = num(t.qty);
        if (price > 0 && qty > 0)
          emit(str(t.symbol), {
            ts: Date.parse(str(t.timestamp)) || Date.now(),
            price,
            qty,
            buy: t.side === "buy",
          });
      }
      return null;
    },
  },
  async depth(inst) {
    const pair = inst.sym.replace("/", "");
    const r = obj(
      obj(
        await getJson(
          `https://api.kraken.com/0/public/Depth?pair=${pair}&count=500`,
        ),
      ).result,
    );
    const d = obj(Object.values(r)[0]);
    return { bids: levels(d.bids), asks: levels(d.asks) };
  },
};

const krakenFut: Adapter = {
  ex: "kraken",
  market: "fut",
  async discover(coins) {
    const j = obj(
      await getJson(
        "https://futures.kraken.com/derivatives/api/v3/instruments",
      ),
    );
    return arr(j.instruments)
      .map(obj)
      .filter(
        (x) =>
          str(x.symbol).startsWith("PF_") &&
          str(x.symbol).endsWith("USD") &&
          x.tradeable !== false,
      )
      .map((x) => ({
        x,
        coin: krakenBase(str(x.base) || str(x.symbol).slice(3, -3)),
      }))
      .filter(({ coin }) => coins.has(coin))
      .map(
        ({ x, coin }) =>
          ({
            ex: "kraken",
            market: "fut",
            coin,
            sym: str(x.symbol),
            mult: num(x.contractSize) || 1,
            quote: "USD",
          }) as Inst,
      );
  },
  ws: {
    url: fixed("wss://futures.kraken.com/ws/v1"),
    perConn: 200,
    subscribe: (syms) =>
      chunks(syms, 100).map((c) =>
        JSON.stringify({ event: "subscribe", feed: "trade", product_ids: c }),
      ),
    parse(d, emit) {
      const j = parseJson(text(d));
      if (!j || Array.isArray(j) || j.feed !== "trade") return null;
      const price = num(j.price);
      const qty = num(j.qty);
      if (price > 0 && qty > 0)
        emit(str(j.product_id), {
          ts: num(j.time) || Date.now(),
          price,
          qty,
          buy: j.side === "buy",
        });
      return null;
    },
  },
  async depth(inst) {
    const d = obj(
      obj(
        await getJson(
          `https://futures.kraken.com/derivatives/api/v3/orderbook?symbol=${inst.sym}`,
        ),
      ).orderBook,
    );
    return { bids: levels(d.bids, inst.mult), asks: levels(d.asks, inst.mult) };
  },
};

// ───────────────────────────────────────────────────────────────── Coinbase (Exchange feed, «matches»)
const coinbase: Adapter = {
  ex: "coinbase",
  market: "spot",
  async discover(coins) {
    const j = arr(await getJson("https://api.exchange.coinbase.com/products"));
    const best = new Map<string, Inst>();
    const rank: Record<string, number> = { USD: 3, USDT: 2, USDC: 1 };
    for (const x of j.map(obj)) {
      const q = str(x.quote_currency);
      const coin = str(x.base_currency);
      if (
        !rank[q] ||
        !coins.has(coin) ||
        x.status !== "online" ||
        x.trading_disabled === true
      )
        continue;
      const cur = best.get(coin);
      if (!cur || rank[q]! > rank[cur.quote]!)
        best.set(coin, {
          ex: "coinbase",
          market: "spot",
          coin,
          sym: str(x.id),
          mult: 1,
          quote: q as Inst["quote"],
        });
    }
    return [...best.values()];
  },
  ws: {
    url: fixed("wss://ws-feed.exchange.coinbase.com"),
    perConn: 200,
    subscribe: (syms) => [
      JSON.stringify({
        type: "subscribe",
        product_ids: syms,
        channels: ["matches"],
      }),
    ],
    parse(d, emit) {
      const j = parseJson(text(d));
      if (!j || Array.isArray(j) || j.type !== "match") return null;
      const price = num(j.price);
      const qty = num(j.size);
      // «side» is the maker order side: a sell maker means the taker bought.
      if (price > 0 && qty > 0)
        emit(str(j.product_id), {
          ts: Date.parse(str(j.time)) || Date.now(),
          price,
          qty,
          buy: j.side === "sell",
        });
      return null;
    },
  },
  async depth(inst) {
    const d = obj(
      await getJson(
        `https://api.exchange.coinbase.com/products/${inst.sym}/book?level=2`,
      ),
    );
    return { bids: levels(d.bids), asks: levels(d.asks) };
  },
};

// ───────────────────────────────────────────────────────────────── Binance.US (a separate exchange, not Binance)
const binanceUs: Adapter = {
  ex: "binanceus",
  market: "spot",
  async discover(coins) {
    const j = obj(await getJson("https://api.binance.us/api/v3/exchangeInfo"));
    const best = new Map<string, Inst>();
    for (const x of arr(j.symbols).map(obj)) {
      const q = str(x.quoteAsset);
      const coin = str(x.baseAsset);
      if (
        x.status !== "TRADING" ||
        !(q === "USD" || q === "USDT") ||
        !coins.has(coin)
      )
        continue;
      if (!best.has(coin) || q === "USDT")
        best.set(coin, {
          ex: "binanceus",
          market: "spot",
          coin,
          sym: str(x.symbol),
          mult: 1,
          quote: q as "USD" | "USDT",
        });
    }
    return [...best.values()];
  },
  ws: {
    url: fixed("wss://stream.binance.us:9443/ws"),
    perConn: 150,
    subscribe: (syms) =>
      chunks(syms, 50).map((c) =>
        JSON.stringify({
          method: "SUBSCRIBE",
          params: c.map((s) => `${s.toLowerCase()}@trade`),
          id: Number(nextId()),
        }),
      ),
    parse(d, emit) {
      const j = parseJson(text(d));
      if (!j || Array.isArray(j) || j.e !== "trade") return null;
      const price = num(j.p);
      const qty = num(j.q);
      if (price > 0 && qty > 0)
        emit(str(j.s), {
          ts: num(j.T) || Date.now(),
          price,
          qty,
          buy: j.m !== true,
        });
      return null;
    },
  },
  async depth(inst) {
    const d = obj(
      await getJson(
        `https://api.binance.us/api/v3/depth?symbol=${inst.sym}&limit=1000`,
      ),
    );
    return { bids: levels(d.bids), asks: levels(d.asks) };
  },
};

// ───────────────────────────────────────────────────────────────── Crypto.com
const cryptoCom: Adapter = {
  ex: "cryptocom",
  market: "spot",
  async discover(coins) {
    const j = obj(
      obj(
        await getJson(
          "https://api.crypto.com/exchange/v1/public/get-instruments",
        ),
      ).result,
    );
    const best = new Map<string, Inst>();
    for (const x of arr(j.data).map(obj)) {
      if (x.inst_type !== "CCY_PAIR" || x.tradable === false) continue;
      const q = str(x.quote_ccy);
      const coin = str(x.base_ccy);
      if (!(q === "USD" || q === "USDT") || !coins.has(coin)) continue;
      if (!best.has(coin) || q === "USD")
        best.set(coin, {
          ex: "cryptocom",
          market: "spot",
          coin,
          sym: str(x.symbol),
          mult: 1,
          quote: q as "USD" | "USDT",
        });
    }
    return [...best.values()];
  },
  ws: {
    url: fixed("wss://stream.crypto.com/exchange/v1/market"),
    perConn: 150,
    openDelayMs: 1100,
    subscribe: (syms) =>
      chunks(syms, 50).map((c) =>
        JSON.stringify({
          id: Number(nextId()),
          method: "subscribe",
          params: { channels: c.map((s) => `trade.${s}`) },
          nonce: Date.now(),
        }),
      ),
    parse(d, emit) {
      const j = parseJson(text(d));
      if (!j || Array.isArray(j)) return null;
      if (j.method === "public/heartbeat")
        return JSON.stringify({ id: j.id, method: "public/respond-heartbeat" });
      const r = obj(j.result);
      if (r.channel !== "trade") return null;
      for (const t of arr(r.data).map(obj)) {
        const price = num(t.p);
        const qty = num(t.q);
        if (price > 0 && qty > 0)
          emit(str(t.i ?? r.instrument_name), {
            ts: num(t.t) || Date.now(),
            price,
            qty,
            buy: str(t.s).toUpperCase() === "BUY",
          });
      }
      return null;
    },
  },
  async depth(inst) {
    const r = obj(
      obj(
        await getJson(
          `https://api.crypto.com/exchange/v1/public/get-book?instrument_name=${inst.sym}&depth=50`,
        ),
      ).result,
    );
    const d = obj(arr(r.data)[0]);
    return { bids: levels(d.bids), asks: levels(d.asks) };
  },
};

// ───────────────────────────────────────────────────────────────── Upbit (KRW market, prices converted to USD)
const upbit: Adapter = {
  ex: "upbit",
  market: "spot",
  async discover(coins) {
    const j = arr(await getJson("https://api.upbit.com/v1/market/all"));
    return j
      .map(obj)
      .map((x) => str(x.market))
      .filter((m) => m.startsWith("KRW-") && coins.has(m.slice(4)))
      .map(
        (m) =>
          ({
            ex: "upbit",
            market: "spot",
            coin: m.slice(4),
            sym: m,
            mult: 1,
            quote: "KRW",
          }) as Inst,
      );
  },
  ws: {
    url: fixed("wss://api.upbit.com/websocket/v1"),
    perConn: 200,
    subscribe: (syms) => [
      JSON.stringify([
        { ticket: `stealth-${nextId()}` },
        { type: "trade", codes: [...syms, "KRW-USDT"] },
      ]),
    ],
    ping: { msg: () => "PING", everyMs: 60_000 },
    parse(d, emit) {
      const j = parseJson(text(d));
      if (!j || Array.isArray(j) || j.type !== "trade") return null;
      const code = str(j.code);
      const price = num(j.trade_price);
      const qty = num(j.trade_volume);
      if (code === "KRW-USDT") {
        setKrwPerUsd(price);
        return null;
      }
      if (price > 0 && qty > 0)
        emit(code, {
          ts: num(j.trade_timestamp) || Date.now(),
          price,
          qty,
          buy: j.ask_bid === "BID",
        });
      return null;
    },
  },
  async depth(inst) {
    const j = arr(
      await getJson(`https://api.upbit.com/v1/orderbook?markets=${inst.sym}`),
    );
    const units = arr(obj(j[0]).orderbook_units).map(obj);
    return {
      bids: units
        .map((u) => [num(u.bid_price), num(u.bid_size)] as Level)
        .filter((l) => l[0] > 0 && l[1] > 0),
      asks: units
        .map((u) => [num(u.ask_price), num(u.ask_size)] as Level)
        .filter((l) => l[0] > 0 && l[1] > 0),
    };
  },
};

// ───────────────────────────────────────────────────────────────── HTX (spot + USDT-margined swaps; gzip frames)
const htxPing = (j: J): string | null =>
  j.ping != null ? JSON.stringify({ pong: j.ping }) : null;
const htxSpot: Adapter = {
  ex: "htx",
  market: "spot",
  async discover(coins) {
    const j = obj(await getJson("https://api.huobi.pro/v1/common/symbols"));
    const best = new Map<string, Inst>();
    for (const x of arr(j.data).map(obj)) {
      const q = str(x["quote-currency"]).toUpperCase();
      const coin = str(x["base-currency"]).toUpperCase();
      if (x.state !== "online" || q !== "USDT" || !coins.has(coin)) continue;
      best.set(coin, {
        ex: "htx",
        market: "spot",
        coin,
        sym: str(x.symbol),
        mult: 1,
        quote: "USDT",
      });
    }
    return [...best.values()];
  },
  ws: {
    url: fixed("wss://api.huobi.pro/ws"),
    perConn: 100,
    subscribe: (syms) =>
      syms.map((s) =>
        JSON.stringify({ sub: `market.${s}.trade.detail`, id: nextId() }),
      ),
    parse(d, emit) {
      const j = parseJson(gunzipText(d));
      if (!j || Array.isArray(j)) return null;
      const pong = htxPing(j);
      if (pong) return pong;
      const ch = str(j.ch);
      if (!ch.endsWith(".trade.detail")) return null;
      const sym = ch.split(".")[1]!;
      for (const t of arr(obj(j.tick).data).map(obj)) {
        const price = num(t.price);
        const qty = num(t.amount);
        if (price > 0 && qty > 0)
          emit(sym, {
            ts: num(t.ts) || Date.now(),
            price,
            qty,
            buy: t.direction === "buy",
          });
      }
      return null;
    },
  },
  async depth(inst) {
    const t = obj(
      obj(
        await getJson(
          `https://api.huobi.pro/market/depth?symbol=${inst.sym}&type=step0`,
        ),
      ).tick,
    );
    return { bids: levels(t.bids), asks: levels(t.asks) };
  },
};
const htxFut: Adapter = {
  ex: "htx",
  market: "fut",
  async discover(coins) {
    const j = obj(
      await getJson(
        "https://api.hbdm.com/linear-swap-api/v1/swap_contract_info?business_type=swap",
      ),
    );
    return arr(j.data)
      .map(obj)
      .filter(
        (x) =>
          num(x.contract_status) === 1 &&
          str(x.contract_code).endsWith("-USDT") &&
          coins.has(str(x.symbol).toUpperCase()),
      )
      .map(
        (x) =>
          ({
            ex: "htx",
            market: "fut",
            coin: str(x.symbol).toUpperCase(),
            sym: str(x.contract_code),
            mult: num(x.contract_size) || 1,
            quote: "USDT",
          }) as Inst,
      );
  },
  ws: {
    url: fixed("wss://api.hbdm.com/linear-swap-ws"),
    perConn: 100,
    subscribe: (syms) =>
      syms.map((s) =>
        JSON.stringify({ sub: `market.${s}.trade.detail`, id: nextId() }),
      ),
    parse(d, emit) {
      const j = parseJson(gunzipText(d));
      if (!j || Array.isArray(j)) return null;
      const pong = htxPing(j);
      if (pong) return pong;
      const ch = str(j.ch);
      if (!ch.endsWith(".trade.detail")) return null;
      const sym = ch.split(".")[1]!;
      for (const t of arr(obj(j.tick).data).map(obj)) {
        const price = num(t.price);
        // «quantity» is in coins; «amount» in contracts (× contract size, applied by the feed through mult when emitted
        // as contracts) — the coin quantity is used when present, converted back to contracts for one code path.
        const coinsQty = num(t.quantity);
        const contracts = num(t.amount);
        const qty =
          coinsQty > 0 ? coinsQty / (contractSize.get(sym) || 1) : contracts;
        if (price > 0 && qty > 0)
          emit(sym, {
            ts: num(t.ts) || Date.now(),
            price,
            qty,
            buy: t.direction === "buy",
          });
      }
      return null;
    },
  },
  async depth(inst) {
    const t = obj(
      obj(
        await getJson(
          `https://api.hbdm.com/linear-swap-ex/market/depth?contract_code=${inst.sym}&type=step0`,
        ),
      ).tick,
    );
    return { bids: levels(t.bids, inst.mult), asks: levels(t.asks, inst.mult) };
  },
};
/** HTX swap contract sizes (coin quantity → contracts for the trade path). */
const contractSize = new Map<string, number>();
const htxFutDiscover = htxFut.discover;
htxFut.discover = async (coins) => {
  const list = await htxFutDiscover(coins);
  for (const i of list) contractSize.set(i.sym, i.mult);
  return list;
};

// ───────────────────────────────────────────────────────────────── Bitfinex (channel ids per connection)
const bitfinex: Adapter = {
  ex: "bitfinex",
  market: "spot",
  async discover(coins) {
    const j = arr(
      await getJson(
        "https://api-pub.bitfinex.com/v2/conf/pub:list:pair:exchange",
      ),
    );
    const pairs = arr(j[0]).map(str);
    const best = new Map<string, Inst>();
    for (const p of pairs) {
      // «BTCUSD», «TESTA:TESTB» for long names; Bitfinex calls USDT «UST».
      const [b, q] = p.includes(":")
        ? (p.split(":") as [string, string])
        : [p.slice(0, -3), p.slice(-3)];
      const quote = q === "USD" ? "USD" : q === "UST" ? "USDT" : null;
      if (!quote || !coins.has(b)) continue;
      if (!best.has(b) || quote === "USD")
        best.set(b, {
          ex: "bitfinex",
          market: "spot",
          coin: b,
          sym: `t${p}`,
          mult: 1,
          quote,
        });
    }
    return [...best.values()];
  },
  ws: {
    url: fixed("wss://api-pub.bitfinex.com/ws/2"),
    // Bitfinex allows 25 public channel subscriptions a connection.
    perConn: 24,
    subscribe: (syms) =>
      syms.map((s) =>
        JSON.stringify({ event: "subscribe", channel: "trades", symbol: s }),
      ),
    ping: {
      msg: () => JSON.stringify({ event: "ping", cid: Date.now() }),
      everyMs: 30_000,
    },
    parse: () => null,
    newParser: () => {
      const chans = new Map<number, string>();
      return (d, emit) => {
        const j = parseJson(text(d));
        if (!j) return null;
        if (!Array.isArray(j)) {
          if (j.event === "subscribed" && j.channel === "trades")
            chans.set(num(j.chanId), str(j.symbol));
          return null;
        }
        const sym = chans.get(num(j[0]));
        // [chanId, "te", [id, mts, amount, price]] — amount > 0 the taker bought.
        if (!sym || j[1] !== "te" || !Array.isArray(j[2])) return null;
        const [, mts, amount, price] = j[2] as number[];
        const qty = Math.abs(num(amount));
        if (num(price) > 0 && qty > 0)
          emit(sym, {
            ts: num(mts) || Date.now(),
            price: num(price),
            qty,
            buy: num(amount) > 0,
          });
        return null;
      };
    },
  },
  async depth(inst) {
    const j = arr(
      await getJson(
        `https://api-pub.bitfinex.com/v2/book/${inst.sym}/P0?len=100`,
      ),
    );
    const bids: Level[] = [];
    const asks: Level[] = [];
    for (const l of j) {
      if (!Array.isArray(l)) continue;
      const p = num(l[0]);
      const amount = num(l[2]);
      if (!(p > 0) || !amount) continue;
      (amount > 0 ? bids : asks).push([p, Math.abs(amount)]);
    }
    return { bids, asks };
  },
};

// ───────────────────────────────────────────────────────────────── Bitstamp
const bitstamp: Adapter = {
  ex: "bitstamp",
  market: "spot",
  async discover(coins) {
    const j = arr(
      await getJson("https://www.bitstamp.net/api/v2/trading-pairs-info/"),
    );
    const best = new Map<string, Inst>();
    for (const x of j.map(obj)) {
      const [b, q] = str(x.name).split("/");
      if (
        x.trading !== "Enabled" ||
        !b ||
        !(q === "USD" || q === "USDT") ||
        !coins.has(b)
      )
        continue;
      if (!best.has(b) || q === "USD")
        best.set(b, {
          ex: "bitstamp",
          market: "spot",
          coin: b,
          sym: str(x.url_symbol),
          mult: 1,
          quote: q as "USD" | "USDT",
        });
    }
    return [...best.values()];
  },
  ws: {
    url: fixed("wss://ws.bitstamp.net"),
    perConn: 100,
    subscribe: (syms) =>
      syms.map((s) =>
        JSON.stringify({
          event: "bts:subscribe",
          data: { channel: `live_trades_${s}` },
        }),
      ),
    ping: {
      msg: () => JSON.stringify({ event: "bts:heartbeat" }),
      everyMs: 30_000,
    },
    parse(d, emit) {
      const j = parseJson(text(d));
      if (!j || Array.isArray(j) || j.event !== "trade") return null;
      const t = obj(j.data);
      const sym = str(j.channel).replace("live_trades_", "");
      const price = num(t.price);
      const qty = num(t.amount);
      // type 0 = buy (the taker bought), 1 = sell.
      if (price > 0 && qty > 0)
        emit(sym, {
          ts: Math.floor(num(t.microtimestamp) / 1000) || Date.now(),
          price,
          qty,
          buy: num(t.type) === 0,
        });
      return null;
    },
  },
  async depth(inst) {
    const d = obj(
      await getJson(`https://www.bitstamp.net/api/v2/order_book/${inst.sym}/`),
    );
    return { bids: levels(d.bids), asks: levels(d.asks) };
  },
};

// ───────────────────────────────────────────────────────────────── BitMart (spot; binary frames are raw deflate)
const bitmart: Adapter = {
  ex: "bitmart",
  market: "spot",
  async discover(coins) {
    const j = obj(
      obj(
        await getJson("https://api-cloud.bitmart.com/spot/v1/symbols/details"),
      ).data,
    );
    const best = new Map<string, Inst>();
    for (const x of arr(j.symbols).map(obj)) {
      const coin = str(x.base_currency);
      if (
        x.trade_status !== "trading" ||
        str(x.quote_currency) !== "USDT" ||
        !coins.has(coin)
      )
        continue;
      best.set(coin, {
        ex: "bitmart",
        market: "spot",
        coin,
        sym: str(x.symbol),
        mult: 1,
        quote: "USDT",
      });
    }
    return [...best.values()];
  },
  ws: {
    url: fixed("wss://ws-manager-compress.bitmart.com/api?protocol=1.1"),
    // 115 channels a connection, ≤ 20 topics a message, ≤ 100 messages per 10 s.
    perConn: 100,
    subscribe: (syms) =>
      chunks(syms, 20).map((c) =>
        JSON.stringify({
          op: "subscribe",
          args: c.map((s) => `spot/trade:${s}`),
        }),
      ),
    ping: { msg: () => "ping", everyMs: 15_000 },
    parse(d, emit) {
      const s = typeof d === "string" ? d : inflateRawSync(d).toString("utf8");
      const j = parseJson(s);
      if (!j || Array.isArray(j) || j.table !== "spot/trade") return null;
      for (const t of arr(j.data).map(obj)) {
        const price = num(t.price);
        const qty = num(t.size);
        if (price > 0 && qty > 0)
          emit(str(t.symbol), {
            ts: num(t.ms_t) || num(t.s_t) * 1000 || Date.now(),
            price,
            qty,
            buy: t.side === "buy",
          });
      }
      return null;
    },
  },
  async depth(inst) {
    const d = obj(
      obj(
        await getJson(
          `https://api-cloud.bitmart.com/spot/quotation/v3/books?symbol=${inst.sym}&limit=50`,
        ),
      ).data,
    );
    return { bids: levels(d.bids), asks: levels(d.asks) };
  },
};

// ───────────────────────────────────────────────────────────────── Bithumb (KRW; the v1 API has Upbit's format)
const bithumb: Adapter = {
  ex: "bithumb",
  market: "spot",
  async discover(coins) {
    const j = arr(await getJson("https://api.bithumb.com/v1/market/all"));
    return j
      .map(obj)
      .map((x) => str(x.market))
      .filter((m) => m.startsWith("KRW-") && coins.has(m.slice(4)))
      .map(
        (m) =>
          ({
            ex: "bithumb",
            market: "spot",
            coin: m.slice(4),
            sym: m,
            mult: 1,
            quote: "KRW",
          }) as Inst,
      );
  },
  ws: {
    url: fixed("wss://ws-api.bithumb.com/websocket/v1"),
    // From 29.12.2026 Bithumb allows at most 250 codes a session.
    perConn: 200,
    subscribe: (syms) => [
      JSON.stringify([
        { ticket: `stealth-${nextId()}` },
        { type: "trade", codes: syms },
      ]),
    ],
    ping: { msg: () => "PING", everyMs: 60_000 },
    parse(d, emit) {
      const j = parseJson(text(d));
      if (!j || Array.isArray(j) || j.type !== "trade") return null;
      const price = num(j.trade_price);
      const qty = num(j.trade_volume);
      if (price > 0 && qty > 0)
        emit(str(j.code), {
          ts: num(j.trade_timestamp) || Date.now(),
          price,
          qty,
          buy: j.ask_bid === "BID",
        });
      return null;
    },
  },
  async depth(inst) {
    const j = arr(
      await getJson(`https://api.bithumb.com/v1/orderbook?markets=${inst.sym}`),
    );
    const units = arr(obj(j[0]).orderbook_units).map(obj);
    return {
      bids: units
        .map((u) => [num(u.bid_price), num(u.bid_size)] as Level)
        .filter((l) => l[0] > 0 && l[1] > 0),
      asks: units
        .map((u) => [num(u.ask_price), num(u.ask_size)] as Level)
        .filter((l) => l[0] > 0 && l[1] > 0),
    };
  },
};

// ───────────────────────────────────────────────────────────────── Hyperliquid (perpetuals, USDC)
const hlInfo = (body: unknown) =>
  getJson("https://api.hyperliquid.xyz/info", {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "Content-Type": "application/json" },
  });
const hyperliquid: Adapter = {
  ex: "hyperliquid",
  market: "fut",
  async discover(coins) {
    const j = obj(await hlInfo({ type: "meta" }));
    const out: Inst[] = [];
    for (const x of arr(j.universe).map(obj)) {
      if (x.isDelisted === true) continue;
      const name = str(x.name);
      // «kPEPE» = 1000 PEPE, the same unit as BingX «1000PEPE».
      const coin =
        name.startsWith("k") && /^k[A-Z0-9]+$/.test(name)
          ? `1000${name.slice(1)}`
          : name;
      if (!coins.has(coin)) continue;
      out.push({
        ex: "hyperliquid",
        market: "fut",
        coin,
        sym: name,
        mult: 1,
        quote: "USDC",
      });
    }
    return out;
  },
  ws: {
    url: fixed("wss://api.hyperliquid.xyz/ws"),
    perConn: 200,
    subscribe: (syms) =>
      syms.map((s) =>
        JSON.stringify({
          method: "subscribe",
          subscription: { type: "trades", coin: s },
        }),
      ),
    ping: { msg: () => JSON.stringify({ method: "ping" }), everyMs: 50_000 },
    parse(d, emit) {
      const j = parseJson(text(d));
      if (!j || Array.isArray(j) || j.channel !== "trades") return null;
      for (const t of arr(j.data).map(obj)) {
        const price = num(t.px);
        const qty = num(t.sz);
        // side «B» = the taker bought, «A» = sold.
        if (price > 0 && qty > 0)
          emit(str(t.coin), {
            ts: num(t.time) || Date.now(),
            price,
            qty,
            buy: t.side === "B",
          });
      }
      return null;
    },
  },
  async depth(inst) {
    const j = obj(await hlInfo({ type: "l2Book", coin: inst.sym }));
    const lv = arr(j.levels);
    return {
      bids: levels(lv[0], 1, "px", "sz"),
      asks: levels(lv[1], 1, "px", "sz"),
    };
  },
};

export const ADAPTERS: Adapter[] = [
  bingxFut,
  bingxSpot,
  okxAdapter("fut"),
  okxAdapter("spot"),
  bitgetAdapter("fut"),
  bitgetAdapter("spot"),
  gateAdapter("fut"),
  gateAdapter("spot"),
  mexcFut,
  mexcSpot,
  kucoinAdapter("fut"),
  kucoinAdapter("spot"),
  krakenFut,
  krakenSpot,
  coinbase,
  binanceUs,
  cryptoCom,
  upbit,
  htxFut,
  htxSpot,
  bitfinex,
  bitstamp,
  bitmart,
  bithumb,
  hyperliquid,
];

/** Price in USD for an instrument quote (USDT / USDC taken as USD; KRW converted). NaN while the KRW rate is unknown. */
export function toUsd(price: number, quote: Inst["quote"]): number {
  if (quote !== "KRW") return price;
  return krwPerUsd > 0 ? price / krwPerUsd : NaN;
}

// ───────────────────────────────────────────────────────────────── 1-minute candles (norm seed after the first start)
/** [open time ms, turnover USD, close USD] of closed 1-minute candles, oldest first; up to ~24 h where the API allows. */
export type K = [number, number, number];
const MINUTE = 60_000;
const nowMin = () => Math.floor(Date.now() / MINUTE) * MINUTE;
const closedOnly = (k: K[]) =>
  k
    .filter((x) => x[0] < nowMin() && x[1] >= 0 && x[2] > 0)
    .sort((a, b) => a[0] - b[0]);
const secOrMs = (v: unknown) => {
  const x = num(v);
  return x < 1e12 ? x * 1000 : x;
};

export const KLINES: Record<string, (inst: Inst) => Promise<K[]>> = {
  "bingx|fut": async (i) => {
    const j = obj(
      await getJson(
        `https://open-api.bingx.com/openApi/swap/v3/quote/klines?symbol=${i.sym}&interval=1m&limit=1440`,
      ),
    );
    return closedOnly(
      arr(j.data)
        .map(obj)
        .map(
          (x) => [num(x.time), num(x.volume) * num(x.close), num(x.close)] as K,
        ),
    );
  },
  "bingx|spot": async (i) => {
    const j = obj(
      await getJson(
        `https://open-api.bingx.com/openApi/spot/v2/market/kline?symbol=${i.sym}&interval=1m&limit=1440`,
      ),
    );
    return closedOnly(
      arr(j.data).map((r) => {
        const a = arr(r);
        const q = num(a[7]);
        return [
          num(a[0]),
          Number.isFinite(q) ? q : num(a[5]) * num(a[4]),
          num(a[4]),
        ] as K;
      }),
    );
  },
  "okx|fut": (i) => okxK(i),
  "okx|spot": (i) => okxK(i),
  "bitget|fut": async (i) => {
    const out: K[] = [];
    let end = nowMin();
    for (let p = 0; p < 2; p++) {
      const j = obj(
        await getJson(
          `https://api.bitget.com/api/v2/mix/market/candles?symbol=${i.sym}&productType=usdt-futures&granularity=1m&limit=1000&endTime=${end}`,
        ),
      );
      const rows = arr(j.data).map((r) => arr(r));
      if (!rows.length) break;
      for (const a of rows) out.push([num(a[0]), num(a[6]), num(a[4])]);
      end = Math.min(...rows.map((a) => num(a[0]))) - 1;
    }
    return closedOnly(out);
  },
  "bitget|spot": async (i) => {
    const j = obj(
      await getJson(
        `https://api.bitget.com/api/v2/spot/market/candles?symbol=${i.sym}&granularity=1min&limit=1000`,
      ),
    );
    return closedOnly(
      arr(j.data).map((r) => {
        const a = arr(r);
        return [num(a[0]), num(a[6]), num(a[4])] as K;
      }),
    );
  },
  "gate|fut": async (i) => {
    const j = arr(
      await getJson(
        `https://api.gateio.ws/api/v4/futures/usdt/candlesticks?contract=${i.sym}&interval=1m&limit=1440`,
      ),
    );
    return closedOnly(
      j.map(obj).map((x) => [secOrMs(x.t), num(x.sum), num(x.c)] as K),
    );
  },
  "gate|spot": async (i) => {
    const j = arr(
      await getJson(
        `https://api.gateio.ws/api/v4/spot/candlesticks?currency_pair=${i.sym}&interval=1m&limit=1000`,
      ),
    );
    return closedOnly(
      j.map((r) => {
        const a = arr(r);
        return [secOrMs(a[0]), num(a[1]), num(a[2])] as K;
      }),
    );
  },
  "mexc|fut": async (i) => {
    const end = Math.floor(Date.now() / 1000);
    const j = obj(
      obj(
        await getJson(
          `https://contract.mexc.com/api/v1/contract/kline/${i.sym}?interval=Min1&start=${end - 86_400}&end=${end}`,
        ),
      ).data,
    );
    const t = arr(j.time);
    const amount = arr(j.amount);
    const close = arr(j.close);
    return closedOnly(
      t.map((x, k) => [secOrMs(x), num(amount[k]), num(close[k])] as K),
    );
  },
  "mexc|spot": async (i) => {
    const j = arr(
      await getJson(
        `https://api.mexc.com/api/v3/klines?symbol=${i.sym}&interval=1m&limit=1000`,
      ),
    );
    return closedOnly(
      j.map((r) => {
        const a = arr(r);
        return [num(a[0]), num(a[7]), num(a[4])] as K;
      }),
    );
  },
  "kucoin|spot": async (i) => {
    const end = Math.floor(Date.now() / 1000);
    const j = obj(
      await getJson(
        `https://api.kucoin.com/api/v1/market/candles?type=1min&symbol=${i.sym}&startAt=${end - 86_400}&endAt=${end}`,
      ),
    );
    return closedOnly(
      arr(j.data).map((r) => {
        const a = arr(r);
        return [secOrMs(a[0]), num(a[6]), num(a[2])] as K;
      }),
    );
  },
  "kucoin|fut": async (i) => {
    const out: K[] = [];
    const now = Date.now();
    for (let p = 0; p < 3; p++) {
      const to = now - p * 480 * MINUTE;
      const j = obj(
        await getJson(
          `https://api-futures.kucoin.com/api/v1/kline/query?symbol=${i.sym}&granularity=1&from=${to - 480 * MINUTE}&to=${to}`,
        ),
      );
      for (const r of arr(j.data)) {
        const a = arr(r);
        out.push([num(a[0]), num(a[5]) * i.mult * num(a[4]), num(a[4])]);
      }
    }
    return closedOnly(out);
  },
  "kraken|spot": async (i) => {
    const r = obj(
      obj(
        await getJson(
          `https://api.kraken.com/0/public/OHLC?pair=${i.sym.replace("/", "")}&interval=1`,
        ),
      ).result,
    );
    const rows = arr(Object.entries(r).find(([k]) => k !== "last")?.[1]);
    return closedOnly(
      rows.map((x) => {
        const a = arr(x);
        return [secOrMs(a[0]), num(a[6]) * num(a[5]), num(a[4])] as K;
      }),
    );
  },
  "coinbase|spot": async (i) => {
    const out: K[] = [];
    let end = nowMin();
    for (let p = 0; p < 5; p++) {
      const start = end - 300 * MINUTE;
      const rows = arr(
        await getJson(
          `https://api.exchange.coinbase.com/products/${i.sym}/candles?granularity=60&start=${new Date(start).toISOString()}&end=${new Date(end).toISOString()}`,
        ),
      );
      for (const r of rows) {
        const a = arr(r);
        out.push([secOrMs(a[0]), num(a[5]) * num(a[4]), num(a[4])]);
      }
      end = start;
    }
    return closedOnly(out);
  },
  "binanceus|spot": async (i) => {
    const out: K[] = [];
    let end = nowMin();
    for (let p = 0; p < 2; p++) {
      const rows = arr(
        await getJson(
          `https://api.binance.us/api/v3/klines?symbol=${i.sym}&interval=1m&limit=1000&endTime=${end}`,
        ),
      );
      if (!rows.length) break;
      for (const r of rows) {
        const a = arr(r);
        out.push([num(a[0]), num(a[7]), num(a[4])]);
      }
      end = num(arr(rows[0])[0]) - 1;
    }
    return closedOnly(out);
  },
  "cryptocom|spot": async (i) => {
    const r = obj(
      obj(
        await getJson(
          `https://api.crypto.com/exchange/v1/public/get-candlestick?instrument_name=${i.sym}&timeframe=1m&count=300`,
        ),
      ).result,
    );
    return closedOnly(
      arr(r.data)
        .map(obj)
        .map((x) => [num(x.t), num(x.v) * num(x.c), num(x.c)] as K),
    );
  },
  "upbit|spot": async (i) => {
    const rate = krwPerUsd;
    if (!(rate > 0)) return [];
    const out: K[] = [];
    let to = "";
    for (let p = 0; p < 2; p++) {
      const rows = arr(
        await getJson(
          `https://api.upbit.com/v1/candles/minutes/1?market=${i.sym}&count=200${to ? `&to=${encodeURIComponent(to)}` : ""}`,
        ),
      ).map(obj);
      if (!rows.length) break;
      for (const x of rows)
        out.push([
          Date.parse(`${str(x.candle_date_time_utc)}Z`),
          num(x.candle_acc_trade_price) / rate,
          num(x.trade_price) / rate,
        ]);
      to = str(rows[rows.length - 1]!.candle_date_time_utc).replace("T", " ");
    }
    return closedOnly(out);
  },
  // Owner 2026-12-22: the new exchanges, so their share is in the start norm of a new coin too.
  "htx|spot": async (i) => {
    const rows = arr(
      obj(
        await getJson(
          `https://api.huobi.pro/market/history/kline?period=1min&size=1440&symbol=${i.sym}`,
        ),
      ).data,
    ).map(obj);
    return closedOnly(
      rows
        .map((x) => [num(x.id) * 1000, num(x.vol), num(x.close)] as K)
        .sort((a, b) => a[0] - b[0]),
    );
  },
  "htx|fut": async (i) => {
    const rows = arr(
      obj(
        await getJson(
          `https://api.hbdm.com/linear-swap-ex/market/history/kline?contract_code=${i.sym}&period=1min&size=1440`,
        ),
      ).data,
    ).map(obj);
    return closedOnly(
      rows
        .map(
          (x) => [num(x.id) * 1000, num(x.trade_turnover), num(x.close)] as K,
        )
        .sort((a, b) => a[0] - b[0]),
    );
  },
  "bitfinex|spot": async (i) => {
    const rows = arr(
      await getJson(
        `https://api-pub.bitfinex.com/v2/candles/trade:1m:${i.sym}/hist?limit=1440`,
      ),
    );
    return closedOnly(
      rows
        .map((x) => {
          const a = arr(x);
          return [num(a[0]), num(a[5]) * num(a[2]), num(a[2])] as K;
        })
        .sort((a, b) => a[0] - b[0]),
    );
  },
  "bitstamp|spot": async (i) => {
    const rows = arr(
      obj(
        obj(
          await getJson(
            `https://www.bitstamp.net/api/v2/ohlc/${i.sym}/?step=60&limit=1000`,
          ),
        ).data,
      ).ohlc,
    ).map(obj);
    return closedOnly(
      rows
        .map(
          (x) =>
            [
              num(x.timestamp) * 1000,
              num(x.volume) * num(x.close),
              num(x.close),
            ] as K,
        )
        .sort((a, b) => a[0] - b[0]),
    );
  },
  "bitmart|spot": async (i) => {
    const rows = arr(
      obj(
        await getJson(
          `https://api-cloud.bitmart.com/spot/quotation/v3/lite-klines?symbol=${i.sym}&step=1&limit=200`,
        ),
      ).data,
    );
    return closedOnly(
      rows
        .map((x) => {
          const a = arr(x);
          return [secOrMs(a[0]), num(a[6]), num(a[4])] as K;
        })
        .sort((a, b) => a[0] - b[0]),
    );
  },
  "bithumb|spot": async (i) => {
    const rate = krwPerUsd;
    if (!(rate > 0)) return [];
    const out: K[] = [];
    let to = "";
    for (let p = 0; p < 2; p++) {
      const rows = arr(
        await getJson(
          `https://api.bithumb.com/v1/candles/minutes/1?market=${i.sym}&count=200${to ? `&to=${encodeURIComponent(to)}` : ""}`,
        ),
      ).map(obj);
      if (!rows.length) break;
      for (const x of rows)
        out.push([
          Date.parse(`${str(x.candle_date_time_utc)}Z`),
          num(x.candle_acc_trade_price) / rate,
          num(x.trade_price) / rate,
        ]);
      to = str(rows[rows.length - 1]!.candle_date_time_utc).replace("T", " ");
    }
    return closedOnly(out.sort((a, b) => a[0] - b[0]));
  },
  "hyperliquid|fut": async (i) => {
    const end = Date.now();
    const rows = arr(
      await hlInfo({
        type: "candleSnapshot",
        req: {
          coin: i.sym,
          interval: "1m",
          startTime: end - 1440 * 60_000,
          endTime: end,
        },
      }),
    ).map(obj);
    return closedOnly(
      rows
        .map((x) => [num(x.t), num(x.v) * num(x.c), num(x.c)] as K)
        .sort((a, b) => a[0] - b[0]),
    );
  },
};

async function okxK(i: Inst): Promise<K[]> {
  const out: K[] = [];
  let after = "";
  for (let p = 0; p < 5; p++) {
    const j = obj(
      await getJson(
        `https://www.okx.com/api/v5/market/candles?instId=${i.sym}&bar=1m&limit=300${after ? `&after=${after}` : ""}`,
      ),
    );
    const rows = arr(j.data).map((r) => arr(r));
    if (!rows.length) break;
    for (const a of rows) out.push([num(a[0]), num(a[7]), num(a[4])]);
    after = str(rows[rows.length - 1]![0]);
  }
  return closedOnly(out);
}
