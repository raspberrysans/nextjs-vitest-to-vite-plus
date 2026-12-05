import { defineConfig } from "vite-plus";
import path from "node:path";

export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  // tsconfig sets jsx: "preserve" because Next owns the real transform,
  // so component tests need the automatic runtime from somewhere.
  // Vite 8 (under Vitest 4) transforms with Oxc and ignores `esbuild`.
  oxc: { jsx: { runtime: "automatic" } },
  test: {
    // Vitest v4 compatibility: preserve mock call history.
    // Remove after tests no longer rely on calls from setup or earlier tests.
    // https://viteplus.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
    // https://vitest.dev/guide/migration/#clearmocks-is-enabled-by-default
    clearMocks: false,
    environment: "node",
  },
});
