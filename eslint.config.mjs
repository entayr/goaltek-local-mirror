import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import react from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "**/dist/**",
      "**/coverage/**",
      "public/**",
      "next-env.d.ts",
      "package-lock.json"
    ]
  },

  js.configs.recommended,
  ...tseslint.configs.recommended,
  react.configs.flat.recommended,

  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node }
    },
    settings: {
      react: { version: "detect" }
    },
    rules: {
      // Временные послабления, чтобы не мешали работе:
      "@typescript-eslint/no-explicit-any": "off",
      "react/react-in-jsx-scope": "off"
    },
    linterOptions: {
      reportUnusedDisableDirectives: true
    }
  },
  {
    files: ["scripts/**/*.{js,mjs,ts}"],
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "no-empty": "off"
    }
  }
]);
