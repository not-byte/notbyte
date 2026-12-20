// Loopback-only test server. Keep production compression at the hosting layer.
import { createServer, request } from "node:http";
import { pipeline } from "node:stream";
import { createGzip } from "node:zlib";

const upstream = Number(process.env.PREVIEW_PORT || 4250);
const port = Number(process.env.GZIP_PORT || 4254);
if (port === upstream)
    throw new Error("Choose separate preview and compression ports");

createServer((req, res) => {
    if (!["GET", "HEAD"].includes(req.method) || !/^\/(?!\/)/.test(req.url)) {
        res.writeHead(405).end();
        return;
    }
    const headers = {
        ...req.headers,
        host: "127.0.0.1:" + upstream,
        "accept-encoding": "identity",
    };
    delete headers.connection;
    const proxy = request(
        {
            host: "127.0.0.1",
            port: upstream,
            path: req.url,
            method: req.method,
            headers,
        },
        (response) => {
            if (res.destroyed || res.writableEnded) {
                response.resume();
                return;
            }
            const h = { ...response.headers };
            delete h.connection;
            delete h["transfer-encoding"];
            const text =
                /^(text\/|application\/(javascript|json|xml)|image\/svg)/i.test(
                    h["content-type"] || "",
                );
            const gzip = (req.headers["accept-encoding"] || "")
                .split(",")
                .some((s) => s.trim() === "gzip");
            const compress =
                text &&
                gzip &&
                !h["content-encoding"] &&
                response.statusCode === 200;
            if (text)
                h.vary = [h.vary, "Accept-Encoding"].filter(Boolean).join(", ");
            if (compress) {
                delete h["content-length"];
                delete h.etag;
                h["content-encoding"] = "gzip";
            }
            res.writeHead(response.statusCode, h);
            const done = (err) => {
                if (err) res.destroy();
            };
            if (compress && req.method === "GET")
                pipeline(response, createGzip(), res, done);
            else pipeline(response, res, done);
        },
    );
    proxy.on("error", () => {
        if (!res.headersSent) res.writeHead(502);
        res.end();
    });
    proxy.end();
}).listen(port, "127.0.0.1", () =>
    console.log("Compressed preview on http://127.0.0.1:" + port),
);
