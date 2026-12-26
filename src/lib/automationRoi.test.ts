import { expect, it } from "@jest/globals";
import { estimateHref, presetFromName, scenarios, workload, type WorkflowKey } from "./data/roiScenarios";
import { automationRoi, stressTest } from "./automationRoi";

const batch = {
  cases: 600, before: 12, after: 1, rate: 80, setup: 5000,
  fees: 300, exceptions: 20, minutes: 5, oversight: 5, cashShare: 50, unitCost: 0,
};

it("separates released capacity from cash after exceptions and oversight", () => {
  expect(automationRoi(batch)).toMatchObject({
    hours: 95, balance: 82600, monthlyCash: 3500, payback: 5000 / 3500,
  });
  expect(automationRoi({ ...batch, cashShare: 0 })).toMatchObject({ monthlyCash: -300, payback: null });
});

it("avoids undefined ratios and rejects invalid batches", () => {
  expect(automationRoi({ ...batch, setup: 0, fees: 0 })?.roi).toBeNull();
  for (const patch of [{ cases: 0 }, { cases: 1.5 }, { rate: NaN }, { exceptions: 101 }, { fees: -1 }]) {
    expect(automationRoi({ ...batch, ...patch })).toBeNull();
  }
});

it("matches the spreadsheet's year-one cash balance and ROI, including a zero cash share", () => {
  const result = automationRoi(batch);
  expect(result?.cashBalance).toBe(37000);
  expect(result?.cashRoi).toBeCloseTo(430.23);
  expect(result?.roi).toBeCloseTo(960.47);
  expect(result?.breakEvenCases).toBe(138);
  expect(automationRoi({ ...batch, cases: 138 })!.cashBalance).toBeGreaterThanOrEqual(0);
  expect(automationRoi({ ...batch, cases: 137 })!.cashBalance).toBeLessThan(0);
  expect(automationRoi({ ...batch, cashShare: 0 })).toMatchObject({
    cashBalance: -8600, cashRoi: -100, breakEvenCases: null, payback: null,
  });
  expect(automationRoi({ ...batch, after: 12, cashShare: 0 })).toMatchObject({
    monthlyCash: -1500, breakEvenCases: null,
  });
  expect(automationRoi({ ...batch, setup: 0, fees: 0 })?.cashRoi).toBeNull();
});

it("subtracts usage fees from each case and limits the setup price to one year of cash flow", () => {
  const input = { ...batch, unitCost: 1 };
  const result = automationRoi(input)!;
  expect(result).toMatchObject({ recurring: 900, monthlyCash: 2900, cashBalance: 29800, maxSetup: 34800 });
  expect(automationRoi({ ...input, setup: result.maxSetup! })!.cashBalance).toBe(0);
  expect(automationRoi({ ...input, unitCost: 7 })).toMatchObject({ maxSetup: null, breakEvenCases: null });
  expect(automationRoi({ ...input, unitCost: -0.5 })).toBeNull();
  expect(automationRoi({ ...input, unitCost: Infinity })).toBeNull();
});

it("keeps a smaller sample valid, caps exceptions and does not change the original", () => {
  expect(stressTest(batch)).toMatchObject({ cases: 480, exceptions: 30, setup: batch.setup });
  expect(stressTest({ ...batch, cases: 1, exceptions: 95 })).toMatchObject({ cases: 1, exceptions: 100 });
  expect(batch).toMatchObject({ cases: 600, exceptions: 20 });
});

it("keeps all scenario links and year-one break-even points consistent with the service figures", () => {
  expect(presetFromName("__proto__", "en")).toBeUndefined();
  expect(presetFromName("invoice-unknown", "en")).toBeUndefined();
  for (const path of Object.keys(scenarios) as WorkflowKey[]) {
    for (const cautious of [true, false]) {
      const input = workload(path, cautious);
      const url = new URL(estimateHref("de", path, cautious), "https://notbyte.com");
      expect(url.hash).toBe("#roi");
      expect(presetFromName(url.searchParams.get("example"), "de")?.input).toEqual(input);
      const threshold = automationRoi(input)!.breakEvenCases!;
      expect(threshold).toBeGreaterThan(1);
      expect(automationRoi({ ...input, cases: threshold })!.cashBalance).toBeGreaterThanOrEqual(-1e-8);
      expect(automationRoi({ ...input, cases: threshold - 1 })!.cashBalance).toBeLessThan(0);
    }
  }
});

it("finds how much paid work must be removed each month and handles an unpaid team", () => {
  const invoices = workload("/automatyzacja-obiegu-faktur");
  const { requiredHours, hours } = automationRoi(invoices)!;
  expect(requiredHours).toBeCloseTo(8.20833);
  expect(automationRoi({ ...invoices, cashShare: requiredHours! * 100 / hours })!.cashBalance).toBeCloseTo(0);
  expect(automationRoi({ ...batch, rate: 0 })).toMatchObject({ requiredHours: null, breakEvenCases: null });
});

it("finds the first non-loss-making volume even when released hours have zero cash value", () => {
  const free = { ...batch, fees: 0, setup: 0, cashShare: 0 };
  expect(automationRoi(free)).toMatchObject({ requiredHours: 0, breakEvenCases: 30, cashBalance: 0 });
  expect(automationRoi({ ...free, cases: 29 })!.cashBalance).toBeLessThan(0);
  expect(automationRoi({ ...free, rate: 0 })!.breakEvenCases).toBe(1);
  expect(automationRoi({ ...free, unitCost: 0.01 })!.breakEvenCases).toBeNull();
});

it("includes a whole case count at exact payback but keeps a real one-cent shortfall", () => {
  const closeMargin = {
    ...batch, cases: 20300, before: 2.5, after: 0.2, exceptions: 0,
    oversight: 2, fees: 180, unitCost: 1.5,
  };
  expect(automationRoi(closeMargin)).toMatchObject({
    breakEvenCases: 20300, cashBalance: 0, cashRoi: 0,
  });
  const oneCentMore = automationRoi({ ...closeMargin, setup: 5000.01 })!;
  expect(oneCentMore.breakEvenCases).toBe(20301);
  expect(oneCentMore.cashBalance).toBeCloseTo(-0.01, 6);
  expect(automationRoi({ ...closeMargin, cases: 20299 })!.cashBalance).toBeLessThan(0);
});

it("does not turn a decimal rounding residue into cash or a viable payback", () => {
  const noMargin = {
    ...batch, before: 3.1, after: 3, rate: 60, cashShare: 100, exceptions: 0,
    oversight: 0, fees: 0, unitCost: 0.1,
  };
  expect(automationRoi(noMargin)).toMatchObject({
    monthlyCash: 0, payback: null, breakEvenCases: null, maxSetup: 0,
  });
  expect(automationRoi({ ...noMargin, setup: 0 })).toMatchObject({
    breakEvenCases: 1, cashBalance: 0, cashBalance24: 0,
  });
});
