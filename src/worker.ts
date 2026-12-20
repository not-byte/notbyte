import handler from "vinext/server/fetch-handler";
import { parseVital } from "./lib/vitals";

async function receiveMetric(request: Request) {
    const reply = (status: number) =>
        new Response(null, {
            status,
            headers: { "Cache-Control": "no-store" },
        });
    if (request.method !== "POST") return reply(405);
    if (request.headers.get("origin") !== new URL(request.url).origin)
        return reply(403);
    if (request.headers.get("content-type") !== "application/json")
        return reply(415);
    const bytes = Number(request.headers.get("content-length"));
    if (!bytes || bytes > 256) return reply(413);
    const sample = parseVital(await request.json().catch(() => null));
    if (!sample) return reply(400);
    // Only low-cardinality dimensions and the measured value go into the metric log.
    console.info(JSON.stringify({ event: "web-vital", ...sample }));
    return reply(204);
}

export default {
    async fetch(request: Request, env: unknown, ctx: unknown) {
        if (new URL(request.url).pathname === "/api/vitals")
            return receiveMetric(request);
        const response: Response = await handler.fetch(request, env, ctx);
        if (response.status !== 404) return response;
        // Vinext may otherwise promote cached negative responses to a one-year shared TTL.
        const headers = new Headers(response.headers);
        headers.set("Cache-Control", "private, no-store");
        return new Response(response.body, { status: 404, headers });
    },
};
