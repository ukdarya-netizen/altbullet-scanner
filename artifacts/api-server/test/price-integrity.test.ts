import test from "node:test";
import assert from "node:assert/strict";
import { priceGap } from "../src/lib/price-integrity.js";

test("owner 2026-12-22: BingX price far from the coin's aggregated price refuses the signal; scales and small gaps pass", () => {
  assert.ok(priceGap("INIT-USDT", 0.20424, 0.232)); // INIT: −12 %
  assert.ok(priceGap("MIRANETWORK-USDT", 0.04079, 0.04547)); // −10 %
  assert.equal(priceGap("SIREN-USDT", 0.01033, 0.01024), null); // +0.9 %
  assert.equal(priceGap("ABC-USDT", 1.05, 1), null); // +5 %: within the limit
  assert.equal(priceGap("1000PEPE-USDT", 0.0035308, 0.0000035265), null); // 1000× contract
  assert.equal(priceGap("1000000MOG-USDT", 0.06365, 0.00000006408), null);
  assert.equal(priceGap("XYZ-USDT", 3.52, 0.00352), null); // unnamed 1000× scale
  assert.ok(priceGap("1000PEPE-USDT", 0.0042, 0.0000035265)); // the scaled price itself 19 % off
});
