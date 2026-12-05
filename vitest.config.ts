import { defineConfig } from "vitest/config";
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
    environment: "node",
  },
});
