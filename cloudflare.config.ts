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
            runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
        },
        env: {
            ASSETS: bindings.assets(),
            IMAGES: bindings.images(),
        },
    }),
});
