/**
 * Owner 2026-12-23: the recorder's event-loop lag went to 2–7 s a minute after the new exchanges and Kraken live
 * books. This measures the synchronous time (ms per minute) of each part that runs on the loop, so the culprit is
 * found by measurement, not guessed. Logged once a minute as «recorder: cpu» (top parts), nothing else changes.
 */
import { performance } from "node:perf_hooks";
import { logger } from "../logger.js";

const ms = new Map<string, number>();
const calls = new Map<string, number>();
const worst = new Map<string, number>();

export function cpuAdd(label: string, t: number): void {
  ms.set(label, (ms.get(label) ?? 0) + t);
  calls.set(label, (calls.get(label) ?? 0) + 1);
  if (t > (worst.get(label) ?? 0)) worst.set(label, t);
}

/** Runs fn and adds its synchronous time to `label`. */
export function cpu<T>(label: string, fn: () => T): T {
  const t0 = performance.now();
  try {
    return fn();
  } finally {
    cpuAdd(label, performance.now() - t0);
  }
}

const ON = process.env.CAB_RECORDER_CHILD === "1"; // only the recorder process logs

// Long blocks of the loop: a 100 ms timer that fires late by more than 500 ms.
let lastTick = performance.now();
let blocks = 0;
let blockMs = 0;
let blockMax = 0;
if (ON)
  setInterval(() => {
    const now = performance.now();
    const late = now - lastTick - 100;
    lastTick = now;
    if (late > 500) {
      blocks++;
      blockMs += late;
      if (late > blockMax) blockMax = late;
    }
  }, 100).unref?.();

if (ON)
  setInterval(() => {
    const top = [...ms.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(
        ([k, v]) =>
          `${k}:${Math.round(v)}ms/${calls.get(k) ?? 0}x/max${Math.round(worst.get(k) ?? 0)}`,
      );
    const total = [...ms.values()].reduce((a, b) => a + b, 0);
    logger.info(
      {
        totalSyncMs: Math.round(total),
        blocks,
        blockMs: Math.round(blockMs),
        blockMaxMs: Math.round(blockMax),
        top,
      },
      "recorder: cpu",
    );
    ms.clear();
    calls.clear();
    worst.clear();
    blocks = 0;
    blockMs = 0;
    blockMax = 0;
  }, 60_000).unref?.();
