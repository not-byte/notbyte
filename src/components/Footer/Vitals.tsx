"use client";

import { useReportWebVitals } from "next/web-vitals";
import { logicalPath } from "@/lib/i18n";
import { allowMetrics } from "@/lib/preferences";
import { parseVital } from "@/lib/vitals";

// Web Vitals belong to the initial document even if the router changes the URL.
const [navigation] = performance.getEntriesByType("navigation");
const path = new URL(navigation?.name ?? location.href).pathname;
const language = path.split("/")[1];
const logical = logicalPath(path);
const template =
    logical === "/"
        ? "home"
        : logical === "/poradniki"
          ? "guides"
          : logical.startsWith("/poradniki/")
            ? "guide"
            : logical === "/realizacje"
              ? "portfolio"
              : logical.startsWith("/projects/")
                ? "project"
                : logical === "/how-we-build"
                  ? "process"
                  : "service";
const device = window.matchMedia("(max-width: 767px)").matches
    ? "small"
    : "large";
const reported = new Set<string>();

function report({
    name,
    value,
    id,
}: {
    name: string;
    value: number;
    id: string;
}) {
    if (!allowMetrics() || reported.has(id)) return;
    const sample = parseVital({
        name,
        value:
            name === "CLS"
                ? Math.round(value * 10000) / 10000
                : Math.round(value),
        language,
        device,
        template,
    });
    if (!sample) return;
    reported.add(id);
    void fetch("/api/vitals", {
        method: "POST",
        body: JSON.stringify(sample),
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        credentials: "omit",
        referrerPolicy: "no-referrer",
        redirect: "error",
    }).catch(() => {});
}

export default function Vitals() {
    useReportWebVitals(report);
    return null;
}
