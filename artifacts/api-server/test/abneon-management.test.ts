import test from "node:test";
import assert from "node:assert/strict";
import {
  getBuStopMilestone,
  getExitProfile,
} from "../src/lib/watcher-config.js";
import { buildSignalManagementLine } from "../src/lib/telegram.js";
import { RELAY_PATTERN_RULES } from "../src/lib/trading-signal-relay.js";
import {
  msgFirstTarget,
  msgPreTargetMilestone,
} from "../src/lib/watcher-formatters.js";

const t: any = {
  id: 1,
  symbol: "VELVET-USDT",
  sentimentKey: "neon_support_bounce",
  entryPrice: 1,
  peakPrice: 1.1,
  detectedAt: new Date(Date.now() - 3_600_000),
  lastMilestone: null,
  status: "active",
  direction: "long",
};

test("ABNeon: +5% notice, no +8% take, B.U. +10%, trailing from +20% at 10 p.p.; no resistance take", () => {
  assert.equal(getBuStopMilestone("neon_support_bounce", "VELVET-USDT"), 10);
  assert.deepEqual(getExitProfile("neon_support_bounce", "VELVET-USDT"), {
    firstTarget: 10,
    trailingActivation: 20,
    trailingGap: 10,
  });
  const line = buildSignalManagementLine("neon_support_bounce", "VELVET-USDT");
  assert.equal(
    line,
    "🛡 <b>Сопровождение:</b> БУ с +10% · трейлинг с +20% на 10 п.п. ниже пика · отмена, если 4H закроется под уровнем",
  );
  assert.doesNotMatch(line, /сопротивлен/);
  const relay = RELAY_PATTERN_RULES.neon_support_bounce as Record<
    string,
    unknown
  >;
  assert.equal(relay.breakevenAtPct, 10);
  assert.equal(relay.trailingActivationPct, 20);
  assert.equal(relay.trailingGapPercentagePoints, 10);
  assert.match(
    msgPreTargetMilestone(t, 5, 1.05),
    /по желанию зафиксируйте часть позиции, б\/у с 10%/,
  );
  // The +8% notice is the plain progress message now (msgPreTargetMilestone), no take.
  const m8 = msgPreTargetMilestone(t, 8, 1.08);
  assert.match(m8, /\+8%/);
  assert.doesNotMatch(m8, /Фиксируй/);
  assert.match(m8, /Стоп в Б\/У при \+10%/);
  const m10 = msgFirstTarget(
    { ...t, status: "in_run", lastMilestone: 10 },
    1.1,
  );
  assert.match(m10, /\+10%: СТОП В Б\/У/);
  assert.doesNotMatch(m10, /Фиксируй/);
  assert.match(m10, /\+20% \(трейлинг\)/);
});
