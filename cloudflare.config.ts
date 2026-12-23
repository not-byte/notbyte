import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
    worker: defineWorker({
        name: "notbyte",
        entrypoint: "./src/worker.ts",
        compatibilityDate: "2026-12-19",
        workersDev: true,
        previewUrls: true,
        assets: {
            htmlHandling: "none",
            notFoundHandling: "none",
            // Keep the private Vinext page cache behind the Worker.
            runWorkerFirst: [
                "/*", "!/_next/static/*", "!/*/_next/static/*",
                "!/cards/*", "!/markdown/*", "!/dark/*", "!/light/*",
            ],
        },
        env: {
            ASSETS: bindings.assets(),
            IMAGES: bindings.images(),
        },
    }),
});
