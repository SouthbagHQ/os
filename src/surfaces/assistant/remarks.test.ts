import { describe, expect, test } from "bun:test";
import { REFUSALS, USEFUL, USELESS, refusal, remark, reply } from "./remarks";

/** Deterministic stand-in for Math.random (mulberry32). */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe("assistant", () => {
  test("is useless about half the time", () => {
    const random = seeded(1924);
    let useless = 0;
    for (let i = 0; i < 4000; i++) {
      if ((USELESS as readonly string[]).includes(remark(random))) useless++;
    }
    expect(useless / 4000).toBeGreaterThan(0.46);
    expect(useless / 4000).toBeLessThan(0.54);
  });

  test("never repeats itself twice running", () => {
    const random = seeded(7);
    for (const next of [remark, refusal, reply]) {
      let last = "";
      for (let i = 0; i < 500; i++) {
        const line = next(random, last);
        if (next !== reply) expect(line).not.toBe(last);
        expect(line).toBeTruthy();
        last = line;
      }
    }
  });

  test("lines are plain ASCII, which the subset fonts are known to carry", () => {
    for (const line of [...USELESS, ...USEFUL, ...REFUSALS]) expect(line).toMatch(/^[\x20-\x7e]+$/);
  });
});
