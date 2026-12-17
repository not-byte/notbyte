// The editor demo and the walkthrough run the same sample match.
type Score = readonly [number, number];

const result: Score = [82, 76];
const wrongHome: Score = [83, 76];
const wrongAway: Score = [82, 78];

function checkScore([home, away]: Score, finalScore: Score | null) {
  if (!finalScore) return "pending";
  return home === finalScore[0] && away === finalScore[1] ? "ready" : "mismatch";
}

export function testBuild(faulty: boolean) {
  const cases: { score: Score; expected: boolean }[] = [
    { score: result, expected: true },
    { score: wrongHome, expected: false },
    { score: wrongAway, expected: false },
  ];
  const checks = cases.map(({ score, expected }) => {
    // The first attempt deliberately misses changes to the away score.
    const accepted = faulty ? score[0] === result[0] : checkScore(score, result) === "ready";
    return { score: score.join("–"), expected, passed: accepted === expected };
  });
  return {
    checks,
    failedScore: checks.find(({ passed }) => !passed)?.score,
    total: checks.length,
    invalidScores: checks.filter(({ expected }) => !expected).map(({ score }) => score),
  };
}

export function previewPost(wrongScore: boolean, final = true) {
  const draft = wrongScore ? wrongAway : result;
  const status = checkScore(draft, final ? result : null);
  return {
    score: draft.join("–"),
    officialScore: final ? result.join("–") : undefined,
    status,
    blocked: status !== "ready",
  };
}
