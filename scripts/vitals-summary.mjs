import { createInterface } from "node:readline";
import { parseVital } from "../src/lib/vitals.ts";

// npm run --silent vitals:report < metrics.jsonl
const buckets = new Map();
let rejected = 0;

function decode(text) {
    try {
        return JSON.parse(text);
    } catch {
        // JSON errors can contain private fragments of the request or log.
        return null;
    }
}

function collect(record, fromTail = false) {
    const sample = parseVital(record);
    if (
        !sample ||
        ((fromTail || record.event !== undefined) &&
            record.event !== "web-vital")
    ) {
        rejected++;
        return;
    }
    const { name, template, language, device, value } = sample;
    const key = [name, template, language, device].join("/");
    if (!buckets.has(key)) {
        buckets.set(key, { name, template, language, device, values: [] });
    }
    buckets.get(key).values.push(value);
}

function consume(record) {
    if (!Array.isArray(record?.logs)) {
        collect(record);
        return;
    }
    for (const log of record.logs) {
        const messages = Array.isArray(log?.message)
            ? log.message
            : [log?.message];
        for (const message of messages) {
            collect(
                typeof message === "string" ? decode(message) : message,
                true,
            );
        }
    }
}

// In addition to JSON Lines, accept indented wrangler tail event objects.
// Only retain a single bounded multiline event. Drop incomplete events at EOF.
const lines = createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
    terminal: false,
});
let pending = "";
for await (const line of lines) {
    if (!line.trim()) continue;
    if (pending) {
        if (line === "}") {
            consume(decode(pending + line));
            pending = "";
            continue;
        }
        if (/^\s/.test(line) && pending.length + line.length < 1_048_576) {
            pending += "\n" + line;
            continue;
        }
        rejected++;
        pending = "";
    }
    if (line === "{") pending = line;
    else consume(decode(line));
}
if (pending) rejected++;

const groups = [...buckets.keys()].sort().map((key) => {
    const { values, ...dimensions } = buckets.get(key);
    values.sort((a, b) => a - b);
    const count = values.length;
    // Nearest rank preserves observed values, including fractional CLS scores.
    return { ...dimensions, count, p75: values[Math.ceil(count * 0.75) - 1] };
});

console.log(JSON.stringify({ groups, rejected }, null, 2));
