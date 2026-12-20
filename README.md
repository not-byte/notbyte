# notByte

The site uses the App Router APIs through Vinext, Vite and a Cloudflare Worker.
Use Node 24 and the checked-in npm lockfile.

## Local production checks

Run `npm ci`, then `npm run build` and `npm run serve:local`. This starts the
local Worker at `http://127.0.0.1:4250`. The separate `preview` and `deploy`
commands publish remotely.

In another terminal run `npm run lint`, `npx tsc --noEmit --incremental false`
and `npm test`. The HTTP audit checks the built pages, linked assets, structured
data, redirects, multilingual Markdown and cold and warm 404 responses.
Rebuild after editing content. The build regenerates images, Markdown,
the icon, font subset and static asset headers.

Run `npm run test:browser` with local Chrome. Set `CHROME_PATH` when needed.
The mobile smoke test blocks form submissions, runs at 4× CPU slowdown and
checks the WebMCP contract in a simulated host. Set `WEBMCP_NATIVE=1` for an
additional run with the experimental Chrome WebMCP protocol enabled. It
invokes the reader before and after navigation and checks the 404 document.

## Performance

Run `npm run bench` against the local Worker for uncompressed diagnostics.
For the CI conditions, keep the Worker running, start `npm run serve:gzip`
in a second terminal and run the following in PowerShell.

```powershell
$env:BENCH_ORIGIN = "http://127.0.0.1:4254"
$env:BENCH_COMPRESSED = "1"
$env:BENCH_RUNS = "3"
npm run bench
```

The local compression proxy only accepts GET and HEAD. Run the interactive
tests on port 4250. The benchmark rotates seven mobile routes and checks the
response encodings in the DevTools logs. The home, service, guide and project
templates have median budgets of 2500 ms LCP, 300 ms TBT, 0.1 CLS, 260 kB
of JavaScript and 500 kB total transfer, with SEO at 100. Reports and traces
are in `benchmarks/results/`. The simulation cannot measure real visitor INP.

## Opt-in field measurements

The performance checkbox is off by default. With consent, the browser sends
LCP, INP, CLS, FCP and TTFB samples to `/api/vitals` on this origin. The
application log entry contains only the metric, value, page template, language
and viewport group. No form values, URLs, visitor IDs or cookies are sent
with the measurement. The server validates the input before logging it.
Hosting request logs and retention are separate operational settings.

Pipe JSON Lines or JSON Worker tail events into `npm run --silent vitals:report`.
The report groups samples by the above dimensions and returns sample counts
and nearest-rank p75. Timings are milliseconds and CLS is unitless.
This needs real traffic and access to Worker logs after launch.

Record editorial changes in `src/lib/publication.ts` when all translations
change together. Keep first publication dates and customer outcomes tied
to verified records.

