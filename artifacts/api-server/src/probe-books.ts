/**
 * One-off measurement (owner 2026-12-22), run by hand in Replit, never by the bot:
 *   ../../node_modules/.pnpm/node_modules/.bin/tsx src/probe-books.ts
 * Loads the instrument lists of every exchange with the light clients (lib/book/lite-books.ts), takes the book of a
 * few coins on every exchange, then one full «minute» for 80 coins, and prints memory and results. No database.
 */
import { bookSourcesFor, fetchBooks, loadBookMarkets, marketStatus } from "./lib/book/lite-books.js";
import { getJson } from "./lib/stealth-live/exchanges.js";

const mb = () => {
  (globalThis as unknown as { gc?: () => void }).gc?.();
  const m = process.memoryUsage();
  return { rssMb: Math.round(m.rss / 2 ** 20), heapMb: Math.round(m.heapUsed / 2 ** 20) };
};
const out: Record<string, unknown> = { start: mb() };

const j = (await getJson("https://open-api.bingx.com/openApi/swap/v2/quote/contracts")) as { data?: { symbol?: string }[] };
const coins = (j.data ?? []).map((x) => String(x.symbol ?? "")).filter((s) => s.endsWith("-USDT")).map((s) => s.slice(0, -5));
out.botCoins = coins.length;

let t = Date.now();
await loadBookMarkets(true, new Set(coins));
out.markets = { ms: Date.now() - t, mem: mb(), perExchange: marketStatus };

const sample = ["BTC", "SOL", "HOME", "INIT", "FRAX"].filter((c) => coins.includes(c));
const perCoin: Record<string, unknown> = {};
for (const c of sample) {
  const r = await fetchBooks(c, 9_000);
  perCoin[c] = {
    sources: bookSourcesFor(c).map((s) => `${s.ex}/${s.market}`),
    ok: r.books.map((b) => {
      const bid = b.bids?.[0]?.[0] ?? 0;
      const usd2 = (b.bids ?? []).filter((l) => l[0] >= bid * 0.98).reduce((s, l) => s + l[0] * l[1], 0);
      return `${b.ex}/${b.market}: ${b.bids?.length ?? 0}/${b.asks?.length ?? 0} lv, bid ${bid}, bids −2% $${Math.round(usd2)}`;
    }),
    failed: r.failed,
  };
}
out.sample = perCoin;
out.afterSample = mb();

const round = coins.slice(0, 80);
t = Date.now();
let books = 0;
let failed = 0;
let i = 0;
let peak = 0;
const timer = setInterval(() => (peak = Math.max(peak, process.memoryUsage().rss / 2 ** 20)), 200);
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (i < round.length) {
      const r = await fetchBooks(round[i++]!, 9_000);
      books += r.books.length;
      failed += Object.keys(r.failed).length;
    }
  }),
);
clearInterval(timer);
out.minuteRound80 = { ms: Date.now() - t, books, failed, peakRssMb: Math.round(peak), after: mb() };
console.log(JSON.stringify(out, null, 1));
process.exit(0);
