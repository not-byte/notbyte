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
  unitCost: number;
}

export function automationRoi(input: RoiInput) {
  const { cases, before, after, rate, setup, fees, exceptions, minutes, oversight, cashShare, unitCost } = input;
  if (Object.values(input).some(n => !Number.isFinite(n) || n < 0 || n > 1e9) ||
    !Number.isInteger(cases) || cases < 1 || exceptions > 100 || cashShare > 100) return null;
  const hoursPerCase = (before - after - minutes * exceptions / 100) / 60;
  const hours = cases * hoursPerCase - oversight;
  const recurring = fees + unitCost * cases;
  const cost = setup + 12 * recurring;
  const balance = hours * rate * 12 - cost;
  // Additional hours always count as a cost, even if freed hours have no cash value.
  const realisedRate = rate * cashShare / 100;
  const monthlyCash = hours * (hours < 0 ? rate : realisedRate) - recurring;
  const cashBalance = 12 * monthlyCash - setup;
  const cost24 = setup + 24 * recurring;
  const cashBalance24 = 24 * monthlyCash - setup;
  // Freed time is valued at the cash share, extra work at full cost. Both constraints
  // have to hold, including for a zero cash share with no running or setup costs.
  function minimumVolume(hourly: number) {
    const contribution = hoursPerCase * hourly - unitCost;
    const fixed = oversight * hourly + fees + setup / 12;
    if (contribution > 0) return fixed / contribution;
    return contribution === 0 && fixed === 0 ? 0 : Infinity;
  }
  const breakEven = Math.max(minimumVolume(realisedRate), minimumVolume(rate));
  return {
    hours, balance, recurring, monthlyCash, cashBalance, cashBalance24,
    cashRoi24: cost24 > 0 ? 100 * cashBalance24 / cost24 : null,
    // Hours of paid work that actually need to disappear from the monthly bill.
    requiredHours: cost === 0 ? 0 : rate > 0 ? cost / (12 * rate) : null,
    // Smallest whole monthly volume covering all first-year costs (constant case mix).
    breakEvenCases: breakEven > Number.MAX_SAFE_INTEGER
      ? null : Math.max(1, Math.ceil(breakEven - Number.EPSILON * breakEven)),
    maxSetup: monthlyCash >= 0 ? 12 * monthlyCash : null,
    cashRoi: cost > 0 ? 100 * cashBalance / cost : null,
    roi: cost > 0 ? 100 * balance / cost : null,
    payback: monthlyCash > 0 ? setup / monthlyCash : null,
  };
}

// A sensitivity check, not a forecast. Keep the same fees and monitoring effort.
export function stressTest(input: RoiInput): RoiInput {
  return { ...input, cases: Math.max(1, Math.round(input.cases * .8)), exceptions: Math.min(100, input.exceptions + 10) };
}
