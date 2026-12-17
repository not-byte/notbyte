/** @jest-environment node */
import { describe, expect, it } from "@jest/globals";
import { NextRequest } from "next/server";
import { localeCookie, localize } from "@/lib/i18n";
import { proxy } from "./proxy";

const base = "https://notbyte.com";
function request(path: string, headers: Record<string, string> = {}) {
  return proxy(new NextRequest(base + path, { headers }));
}

describe("Language routing", () => {
  it("falls back to English without a usable country, independently of browser settings", () => {
    for (const country of ["", "XX", "ES", "T1"]) {
      const response = request("/", { "accept-language": "de", "cf-ipcountry": country });
      expect(response.status).toBe(307);
      expect(response.headers.get("location")).toBe(base + "/en");
      expect(response.headers.get("cache-control")).toContain("no-store");
    }
  });

  it("matches the visitor's country on an unprefixed inbound link", () => {
    for (const [header, code, target] of [
      ["cf-ipcountry", "PL", "/pl/realizacje"],
      ["x-vercel-ip-country", "DE", "/de/referenzen"],
      ["cloudfront-viewer-country", "AT", "/de/referenzen"],
      ["x-country-code", "CH", "/de/referenzen"],
      ["x-country-code", "LI", "/de/referenzen"],
    ]) {
      const result = request("/realizacje?demo=failed-test", { [header]: code });
      expect(result.headers.get("location")).toBe(base + target + "?demo=failed-test");
    }
  });

  it("respects an explicit language URL before a saved choice and a saved choice before geography", () => {
    const headers = { cookie: localeCookie + "=de", "cf-ipcountry": "PL" };
    expect(request("/en/work", headers).headers.has("location")).toBe(false);
    expect(request("/pl", headers).headers.has("location")).toBe(false);
    expect(request("/", headers).headers.get("location")).toBe(base + "/de");
    expect(request("/", { ...headers, cookie: localeCookie + "=xx" }).headers.get("location")).toBe(base + "/pl");
  });

  it("keeps anchors, search params, mixed-case project IDs and external links intact", () => {
    expect(localize("de", "/en/work?demo=failed-test#demo")).toBe("/de/referenzen?demo=failed-test#demo");
    expect(localize("pl", "/de#faq")).toBe("/pl#faq");
    expect(localize("en", "/projects/Mixed_Case")).toBe("/en/projects/Mixed_Case");
    expect(localize("pl", "#work")).toBe("#work");
    expect(localize("en", "mailto:info@notbyte.com")).toBe("mailto:info@notbyte.com");
  });
});
