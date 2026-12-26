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

// Decimal inputs can leave a rounding residue when the savings exactly cover
// the costs. Compare at the scale of the original amounts, before cancellation.
function difference(a: number, b: number, scale = 0) {
  const net = a - b;
  const tolerance = 8 * Number.EPSILON * Math.max(Math.abs(a), Math.abs(b), scale);
  return Math.abs(net) <= tolerance ? 0 : net;
}

export function automationRoi(input: RoiInput) {
  const { cases, before, after, rate, setup, fees, exceptions, minutes, oversight, cashShare, unitCost } = input;
  if (Object.values(input).some(n => !Number.isFinite(n) || n < 0 || n > 1e9) ||
    !Number.isInteger(cases) || cases < 1 || exceptions > 100 || cashShare > 100) return null;
  const hoursPerCase = difference(before, after + minutes * exceptions / 100) / 60;
  const originalHours = cases * before / 60;
  const hours = difference(cases * hoursPerCase, oversight, originalHours);
  const recurring = fees + unitCost * cases;
  const cost = setup + 12 * recurring;
  const balance = difference(hours * rate * 12, cost, originalHours * rate * 12);
  // Additional hours always count as a cost, even if freed hours have no cash value.
  const realisedRate = rate * cashShare / 100;
  const cashRate = hours < 0 ? rate : realisedRate;
  const monthlyCash = difference(hours * cashRate, recurring, originalHours * cashRate);
  const cashBalance = difference(12 * monthlyCash, setup, 12 * originalHours * cashRate);
  const cost24 = setup + 24 * recurring;
  const cashBalance24 = difference(24 * monthlyCash, setup, 24 * originalHours * cashRate);
  // Freed time is valued at the cash share, extra work at full cost. Both constraints
  // have to hold, including for a zero cash share with no running or setup costs.
  function minimumVolume(hourly: number) {
    const originalCost = before * hourly / 60;
    const contribution = difference(hoursPerCase * hourly, unitCost, originalCost);
    const fixed = oversight * hourly + fees + setup / 12;
    if (contribution <= 0) return contribution === 0 && fixed === 0 ? 0 : Infinity;
    // Check whether the lower whole case count already pays for itself.
    const lower = Math.floor(fixed / contribution);
    return difference(lower * contribution, fixed, lower * originalCost) >= 0 ? lower : lower + 1;
  }
  const breakEven = Math.max(minimumVolume(realisedRate), minimumVolume(rate));
  return {
    hours, balance, recurring, monthlyCash, cashBalance, cashBalance24,
    cashRoi24: cost24 > 0 ? 100 * cashBalance24 / cost24 : null,
    // Hours of paid work that actually need to disappear from the monthly bill.
    requiredHours: cost === 0 ? 0 : rate > 0 ? cost / (12 * rate) : null,
    // Smallest whole monthly volume covering all first-year costs (constant case mix).
    breakEvenCases: Number.isSafeInteger(breakEven) ? Math.max(1, breakEven) : null,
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
