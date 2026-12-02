import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["_site/**", "vendor/**"] },
  {
    ...js.configs.recommended,
    files: ["**/*.js"],
    languageOptions: {
      globals: globals.browser,
    },
  },
];