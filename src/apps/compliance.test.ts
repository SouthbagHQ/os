import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { LAWS } from "./compliance";

const source = readFileSync(new URL("./compliance.ts", import.meta.url), "utf8");

describe("compliance", () => {
  test("every law is breached and every right has an answer", () => {
    expect(new Set(LAWS.map((law) => law.id)).size).toBe(LAWS.length);
    expect(LAWS.every((law) => law.name && law.breach && law.ask && law.answer)).toBe(true);
  });
  test("each region is one block, so it gets one heading", () => {
    const runs = LAWS.map((law) => law.region).filter((region, i, all) => region !== all[i - 1]);
    expect(new Set(runs).size).toBe(runs.length);
    expect(runs[0]).toBe("European Union");
    expect(runs.length).toBeGreaterThan(1);
  });
  test("it is only a joke: it says so, and it collects nothing", () => {
    expect(source).toContain("Southbag is satire.");
    expect(source).not.toMatch(/localStorage|cookie\s*=|fetch\(|capture\(|sendBeacon|XMLHttpRequest/);
  });
});
