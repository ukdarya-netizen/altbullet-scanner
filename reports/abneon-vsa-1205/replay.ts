// ABNeon historical replay with the production detector (arming) and R8 v3 entry (buyer = Lucy 4H >= 120 avg).
import { readFileSync, writeFileSync } from "fs";
import {
  evaluateAbneonSupportBounce,
  resolveFrozenZone,
  NEON_SWEEP_RECLAIM_BARS,
} from "/home/claude/altbullet-scanner/artifacts/api-server/src/lib/stealth-abneon-detectors.ts";
import { ruleEntryOnArm, ABNEON_ARM_WINDOW_H } from "/home/claude/altbullet-scanner/artifacts/api-server/src/lib/abneon-rule-entry.ts";
import { lucyBuyerAt4hCandle } from "/home/claude/altbullet-scanner/artifacts/api-server/src/lib/abneon-volume-gate.ts";

const H1 = 3600e3, H4 = 4 * H1, D = 864e5;
const START = Date.parse(process.argv[2] ?? "2026-07-15T00:00:00Z");
const shard = +(process.argv[3] ?? 0), nShards = +(process.argv[4] ?? 1);
type C = { time: number; open: number; high: number; low: number; close: number; volume: number };
function load(f: string, off: number, filter?: (s: string) => boolean) {
  const m = new Map<string, C[]>();
  for (const l of readFileSync(f, "utf8").split("\n")) {
    if (!l || l.startsWith("symbol")) continue;
    const p = l.split(",");
    if (filter && !filter(p[0]!)) continue;
    const c = { time: +p[off]!, open: +p[off + 1]!, high: +p[off + 2]!, low: +p[off + 3]!, close: +p[off + 4]!, volume: +p[off + 5]! };
    if (!m.has(p[0]!)) m.set(p[0]!, []);
    m.get(p[0]!)!.push(c);
  }
  for (const [k, a] of m) {
    a.sort((x, y) => x.time - y.time);
    m.set(k, a.filter((c, i) => i === 0 || c.time !== a[i - 1]!.time));
  }
  return m;
}
const allSyms = [...new Set(readFileSync("/home/claude/stl2/h4all.csv", "utf8").split("\n").map((l) => l.split(",")[0]!).filter(Boolean))].sort();
const mine = new Set(allSyms.filter((s, i) => i % nShards === shard && s !== "BTC-USDT" && !s.startsWith("NC")));
const d1 = load("/home/claude/stl2/d1.csv", 2, (s) => mine.has(s));
const h4m = load("/home/claude/stl2/h4all.csv", 1, (s) => mine.has(s));
const h1m = load("h1.csv", 1, (s) => mine.has(s));
const fut = new Map<string, Map<number, number>>(), spot = new Map<string, Map<number, number>>();
for (const l of readFileSync("cg4.csv", "utf8").split("\n")) {
  if (!l) continue;
  const [s, mk, t, v] = l.split(",");
  if (!mine.has(s!)) continue;
  const m = mk === "futures" ? fut : spot;
  if (!m.has(s!)) m.set(s!, new Map());
  m.get(s!)!.set(+t!, +v!);
}
const out = ["symbol,armTime,top,bottom,count,testTime,testLow,testLowAt,buyerTime,entryTime,entry,buyerColour"];
const voids: Record<string, number> = {};
let nArms = 0;
const upTo = <T extends { time: number }>(a: T[], tf: number, now: number, keep: number) => {
  let hi = a.length;
  while (hi > 0 && a[hi - 1]!.time + tf > now) hi--;
  return a.slice(Math.max(0, hi - keep), hi);
};
(async () => {
  for (const s of mine) {
    const days = d1.get(s), h4 = h4m.get(s), h1 = h1m.get(s);
    if (!days || !h4 || !h1) continue;
    let arm: { level: number; armedAt: number } | null = null;
    for (let i = 0; i < h4.length; i++) {
      const closeAt = h4[i]!.time + H4;
      if (closeAt < START) continue;
      const obs = closeAt + 60e3;
      const zoneDays = upTo(days, D, obs, 702);
      const c4 = upTo(h4, H4, obs, 200), c1 = upTo(h1, H1, obs, 400);
      if (c1.length < 30 || c4.length < 30) continue;
      const res = evaluateAbneonSupportBounce({ candles4h: c4 as any, zoneCandles1d: zoneDays as any, candles1h: c1 as any, observedAt: obs, sweepReclaimBars: NEON_SWEEP_RECLAIM_BARS });
      const fresh = (res.status === "armed" || res.status === "qualified") && res.frozenLevel != null && res.armCandleTime != null;
      if (!arm) {
        if (!fresh) continue;
        arm = { level: res.frozenLevel!, armedAt: res.armCandleTime! };
        nArms++;
      } else if (fresh && res.frozenLevel! > arm.level * (1 + 1e-9) && res.armCandleTime! > arm.armedAt) {
        arm = { level: res.frozenLevel!, armedAt: res.armCandleTime! };
        nArms++;
      }
      // step hourly until the next 4H close
      for (let now = closeAt + 60e3; now <= closeAt + H4; now += H1) {
        if (!arm) break;
        const zone = resolveFrozenZone(upTo(days, D, arm.armedAt + H1, 702) as any, arm.armedAt, arm.level, D);
        const r1 = upTo(h1, H1, now, 120).filter((c) => c.time >= arm!.armedAt - H4);
        const r4 = upTo(h4, H4, now, 200);
        const r = await ruleEntryOnArm({
          candles1h: r1, candles4h: r4, zone: { bottom: zone.bottom, top: zone.top }, armTime: arm.armedAt, nowMs: now,
          lucy: async (t, cAt) => {
            const f = fut.get(s);
            if (!f) return { ok: false, reason: "no_aggregated_volume", colours: [] } as any;
            return lucyBuyerAt4hCandle({ candles4h: upTo(h4, H4, cAt, 200), agg4hUsdByTime: f, spot4hUsdByTime: spot.get(s) ?? null, candleOpenTime: t, nowMs: cAt });
          },
        });
        if (r.status === "entry") {
          out.push([s, arm.armedAt, zone.top, zone.bottom, zone.count, r.testTime, r.testLow, r.testLowAt, r.buyerCandleTime, r.candleTime, r.entry, (r.touch as any).colours?.[0] ?? ""].join(","));
          arm = null;
        } else if (r.status === "void") {
          voids[r.reason] = (voids[r.reason] ?? 0) + 1;
          arm = null;
        } else if (now > arm.armedAt + (ABNEON_ARM_WINDOW_H + 1) * H1) {
          voids["timeout_guard"] = (voids["timeout_guard"] ?? 0) + 1;
          arm = null;
        }
      }
    }
  }
  writeFileSync(`entries_${shard}.csv`, out.join("\n"));
  console.log("shard", shard, "symbols", mine.size, "arms", nArms, "entries", out.length - 1, JSON.stringify(voids));
})();
