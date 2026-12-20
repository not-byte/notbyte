import { execFileSync } from "node:child_process";
import { describe, expect, it } from "@jest/globals";
import { parseVital } from "./vitals";

const sample = {
    name: "LCP",
    value: 1500,
    template: "home",
    language: "pl",
    device: "small",
};

describe("Web Vitals input", () => {
    it("keeps only the measured value and supported dimensions", () => {
        expect(
            parseVital({ ...sample, url: "/private", user: "unknown" }),
        ).toEqual(sample);
    });

    it("accepts zero and the upper bounds for scores and durations", () => {
        for (const data of [
            { ...sample, name: "CLS", value: 0 },
            { ...sample, name: "CLS", value: 100 },
            { ...sample, name: "INP", value: 600_000 },
        ]) {
            expect(parseVital(data)).toEqual(data);
        }
    });

    it("rejects malformed, non-finite, out-of-range and unknown fields", () => {
        for (const data of [
            null,
            "LCP",
            {},
            { ...sample, value: "500" },
            { ...sample, value: Number.NaN },
            { ...sample, value: Infinity },
            { ...sample, value: -1 },
            { ...sample, value: 600_001 },
            { ...sample, name: "CLS", value: 100.01 },
            { ...sample, name: "custom" },
            { ...sample, language: "fr" },
            { ...sample, template: "/customer/123" },
            { ...sample, device: "phone" },
        ]) {
            expect(parseVital(data)).toBe(null);
        }
    });
});

function report(lines: string[]) {
    const output = execFileSync(
        process.execPath,
        ["scripts/vitals-summary.mjs"],
        {
            input: lines.join("\n"),
            encoding: "utf8",
        },
    );
    return JSON.parse(output);
}

describe("Web Vitals report", () => {
    it("uses nearest-rank p75 independently for each set of dimensions", () => {
        const { value, ...dimensions } = sample;
        const rows = [
            ...[400, 20, value, 100].map((n) => ({ ...sample, value: n })),
            { ...sample, name: "CLS", value: 0.045 },
            { ...sample, language: "en", value: 1000 },
            { ...sample, template: "guide", value: 1200 },
            { ...sample, device: "large", value: 1300 },
        ];
        expect(report(rows.map((row) => JSON.stringify(row)))).toEqual({
            groups: [
                { ...dimensions, name: "CLS", count: 1, p75: 0.045 },
                { ...dimensions, template: "guide", count: 1, p75: 1200 },
                { ...dimensions, language: "en", count: 1, p75: 1000 },
                { ...dimensions, device: "large", count: 1, p75: 1300 },
                { ...dimensions, count: 4, p75: 400 },
            ],
            rejected: 0,
        });
    });

    it("combines Worker messages and tail logs without printing request data", () => {
        const { value, ...dimensions } = sample;
        const message = JSON.stringify({ event: "web-vital", ...sample });
        const trace = {
            event: { request: { url: "/private" } },
            logs: [{ message: [message] }],
        };
        expect(
            report([
                "malformed private input",
                JSON.stringify({ ...sample, event: "another-event" }),
                JSON.stringify({ ...sample, template: "/private" }),
                message,
                JSON.stringify(trace),
                JSON.stringify(trace, null, 2),
            ]),
        ).toEqual({
            groups: [{ ...dimensions, count: 3, p75: value }],
            rejected: 3,
        });
    });

    it("emits no synthetic measurements when no sample is valid", () => {
        expect(report(["", "{"])).toEqual({ groups: [], rejected: 1 });
    });
});
