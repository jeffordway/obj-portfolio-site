// ESLint settings. Next.js ships its own rules as a ready-made "flat config",
// so we just import them. Run with `pnpm lint`.
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Tests often need loose types and require() to build fake data. That's fine there.
    files: ["**/__tests__/**", "**/*.test.{ts,tsx}", "src/testUtils/**"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-require-imports": "off",
    },
  },
  // Folders that are generated, or one-off Sanity scripts that are on their way out
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "next-env.d.ts",
    "src/sanity/data/**",
    "scripts/**",
  ]),
]);
