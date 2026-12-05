import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  // tsconfig sets jsx: "preserve" because Next owns the real transform,
  // so component tests need the automatic runtime from somewhere.
  esbuild: { jsx: "automatic" },
  test: {
    environment: "node",
  },
});
