import { defineConfig } from "oxlint";

export default defineConfig({
    plugins: ["typescript", "react", "nextjs"],
    categories: {
        correctness: "warn",
    },
    rules: {
        "eslint/no-unused-vars": "error",
        "typescript/no-implied-eval": "off",
    },
    overrides: [
        {
            files: ["src/**/*.test.ts", "src/**/*.test.tsx"],
            rules: {
                "eslint/no-unused-expressions": "off",
            },
        },
    ],
});
