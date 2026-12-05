import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: [".next", "node_modules", "next-env.d.ts"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: { "react-hooks": reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
    },
  },
  {
    // The subtitle library's modules may import each other; everything
    // else must go through the barrel in src/lib/subtitleConverters.ts.
    files: ["**/*.{ts,tsx}"],
    ignores: ["src/lib/subtitles/**", "src/lib/subtitleConverters.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/lib/subtitles/*", "**/lib/subtitles/*"],
              message: "Import from @/lib/subtitleConverters instead.",
            },
          ],
        },
      ],
    },
  },
);
