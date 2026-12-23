import { expect, it } from "@jest/globals";
import { automationRoi } from "./automationRoi";

const batch = {
  cases: 600, before: 12, after: 1, rate: 80, setup: 5000,
  fees: 300, exceptions: 20, minutes: 5, oversight: 5, cashShare: 50,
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
