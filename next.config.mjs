import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "standalone",
    images: { formats: ["image/avif", "image/webp"] },
    allowedDevOrigins: ["127.0.0.1"],
    outputFileTracingRoot: root,
    turbopack: { root },
    // Include the native libvips binaries in the standalone image optimizer.
    outputFileTracingIncludes: {
        "/*": ["./node_modules/@img/sharp-win32-*/lib/*.dll", "./node_modules/@img/sharp-libvips-*/lib/*"],
    },
};

export default nextConfig;
