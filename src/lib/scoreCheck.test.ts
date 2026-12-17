import { describe, expect, it } from "@jest/globals";
import { previewPost, testBuild } from "./scoreCheck";

describe("Score checker", () => {
  it("catches an implementation that checks only the home team", () => {
    const build = testBuild(true);
    expect(build.failedScore).toBe("82–78");
    expect(build.checks.map((check) => check.passed)).toEqual([true, true, false]);
    expect(build.failedScore).toBe(previewPost(true).score);
  });

  it("passes the corrected implementation and allows an accurate post", () => {
    const build = testBuild(false);
    expect(build.failedScore).toBeUndefined();
    expect(build.invalidScores).toEqual(["83–76", "82–78"]);
    const preview = previewPost(false);
    expect(preview.score).toBe(preview.officialScore);
    expect(preview.blocked).toBe(false);
  });

  it("blocks the wrong score in the editor even when the home score matches", () => {
    expect(previewPost(true)).toEqual({
      score: "82–78",
      officialScore: "82–76",
      blocked: true,
      status: "mismatch",
    });
  });

  it("holds the same draft until the scorekeeper confirms the result", () => {
    const pending = previewPost(false, false);
    const confirmed = previewPost(false);
    expect(pending.status).toBe("pending");
    expect(pending.blocked).toBe(true);
    expect(confirmed.score).toBe(pending.score);
    expect(confirmed.status).toBe("ready");
    expect(confirmed.blocked).toBe(false);
  });

  it("still checks a late result against both numbers", () => {
    expect(previewPost(true, false).status).toBe("pending");
    expect(previewPost(true).status).toBe("mismatch");
  });
});
