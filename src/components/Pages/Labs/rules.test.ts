import { describe, expect, it } from "@jest/globals";
import { locales } from "@/lib/i18n";
import { labEstimate, experiments, labIds, labModels } from "@/lib/data/labs";
import { presetFromName, workload } from "@/lib/data/roiScenarios";
import { demoCase } from "./cases";
import { checkInvoice, readOrder, routeLead, summariseSales } from "./rules";

describe("notByte Labs", () => {
  it("only drafts an order with one unambiguous product, count and destination", () => {
    expect(readOrder(" k-27 × 12 \r\n Bielsko-Biała")).toEqual({ state: "draft", code: "K-27", quantity: 12, city: "Bielsko-Biała" });
    expect(readOrder("When will order #2048 arrive?")).toMatchObject({ state: "tracking", time: "14:00–16:00" });
    expect(readOrder("Kiedy dotrze zamówienie #2059?")).toMatchObject({ state: "tracking", time: "10:00–12:00" });
    expect(readOrder("Wann kommt Bestellung #1234 an?")).toMatchObject({ state: "unknown" });
    for (const mail of ["", "K-27\nZabrze", "K-27 X 0\nZabrze", "B-14 x 1", "K-27 x 24\nB-14 x 5\nZabrze", "W-01 x 5\nZabrze"]) {
      expect(readOrder(mail).state).not.toBe("draft");
    }
  });

  it("compares invoice amounts in cents and blocks repeats even when the totals match", () => {
    expect(checkInvoice("fv-1234", "0.10", "0,20", "0.30")).toMatchObject({ state: "ready", total: .3 });
    expect(checkInvoice(" FV-1048 ", "10", "0", "10")).toMatchObject({ state: "duplicate" });
    expect(checkInvoice("FV-1234", "10", "2.3", "12,29")).toMatchObject({ state: "mismatch", difference: -.01 });
    expect(checkInvoice("1234", "10", "0", "10").state).toBe("number");
    for (const value of ["", "11e2", "1.111", "-10", "1,23.4", "Infinity"]) {
      expect(checkInvoice("FV-1234", "10", "0", value).state).toBe("invalid");
    }
  });

  it("distinguishes a missing store from zero sales, deduplicates and flags conflicts", () => {
    const rows = "Gliwice;A;100;12,55\nZabrze;B;0;0\n";
    expect(summariseSales("Gliwice;A;100;12,55").state).toBe("missing");
    expect(summariseSales(rows + "Gliwice;A;100;12.55")).toMatchObject({ state: "ready", orders: 2, duplicates: 1, net: 87.45 });
    expect(summariseSales(rows + "Gliwice;a;100;20")).toEqual({ state: "conflict", id: "A" });
    expect(summariseSales("Gliwice;A;100;0\nZabrze;A;100;0")).toEqual({ state: "conflict", id: "A" });
    for (const row of ["Zabrze;3;2;3", "Zabrze;3;;0", "Zabrze;4", "Other;4;1;0"]) {
      expect(summariseSales(rows + row)).toEqual({ state: "invalid", row: 3 });
    }
  });

  it("honours existing owners and handles both sides of the lead threshold", () => {
    expect(routeLead("existing", "automation", "")).toBe("owner");
    expect(routeLead("new", "systems", "")).toBe("ask");
    expect(routeLead("new", "systems", "-1")).toBe("invalid");
    expect(routeLead("new", "systems", "9999,99")).toBe("pilot");
    expect(routeLead("new", "systems", "10000")).toBe("integrations");
    expect(routeLead("new", "automation", "10000")).toBe("automation");
  });

  it.each(locales)("shows an exception first and passes the same monthly model to ROI in %s", lang => {
    const copy = experiments(lang);
    for (const id of labIds) {
      const trial = demoCase(lang, id);
      const results = trial.presets.map(([, values]) => trial.inspect(values));
      expect(results[0].ready).toBe(false);
      expect(results[1].ready).toBe(true);
      expect(new Set(results.map(r => r.title)).size).toBe(3);
      const model = labEstimate(lang, id, copy[id].volume);
      const link = new URL(model.url, "https://notbyte.com");
      expect(presetFromName(link.searchParams.get("example"), lang)?.input).toEqual(workload(labModels[id]));
      expect(link.hash).toBe(lang === "de" ? "#roi" : "#demo");
    }
  });
});
