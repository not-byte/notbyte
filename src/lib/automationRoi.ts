export interface RoiInput {
  cases: number;
  before: number;
  after: number;
  rate: number;
  setup: number;
  fees: number;
  exceptions: number;
  minutes: number;
  oversight: number;
  cashShare: number;
}

export function automationRoi(input: RoiInput) {
  const { cases, before, after, rate, setup, fees, exceptions, minutes, oversight, cashShare } = input;
  if (Object.values(input).some(n => !Number.isFinite(n) || n < 0 || n > 1e9) ||
    !Number.isInteger(cases) || cases < 1 || exceptions > 100 || cashShare > 100) return null;
  const hoursPerCase = (before - after - minutes * exceptions / 100) / 60;
  const hours = cases * hoursPerCase - oversight;
  const cost = setup + 12 * fees;
  const balance = hours * rate * 12 - cost;
  // Additional hours always count as a cost, even if freed hours have no cash value.
  const monthlyCash = hours * rate * (hours < 0 ? 1 : cashShare / 100) - fees;
  // Same denominator as notByte-ROI.xlsx B26. Cash savings can be much lower than capacity.
  const cashBalance = 12 * monthlyCash - setup;
  const realisedRate = rate * cashShare / 100;
  const breakEven = hoursPerCase > 0 && realisedRate > 0
    ? (oversight + cost / (12 * realisedRate)) / hoursPerCase
    : null;
  return {
    hours, balance, monthlyCash, cashBalance,
    // Smallest whole monthly volume covering all first-year costs (constant case mix).
    breakEvenCases: breakEven === null || breakEven > Number.MAX_SAFE_INTEGER
      ? null : Math.max(1, Math.ceil(breakEven - Number.EPSILON * breakEven)),
    cashRoi: cost > 0 ? 100 * cashBalance / cost : null,
    roi: cost > 0 ? 100 * balance / cost : null,
    payback: monthlyCash > 0 ? setup / monthlyCash : null,
  };
}
