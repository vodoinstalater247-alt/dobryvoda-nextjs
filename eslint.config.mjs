import next from "@next/eslint-plugin-next";
import parser from "@typescript-eslint/parser";

export default [{
  files: ["eslint.config.mjs", "app/**/*.ts", "app/**/*.tsx", "src/**/*.ts", "src/**/*.tsx"],
  languageOptions: { parser },
  plugins: { "@next/next": next },
  rules: {
    ...next.configs.recommended.rules,
    "no-dupe-keys": "error",
    "no-duplicate-case": "error",
    "no-unreachable": "error",
    "no-fallthrough": "error",
    "no-unsafe-finally": "error",
    "no-constant-binary-expression": "error",
    "no-invalid-regexp": "error",
    "no-unsafe-optional-chaining": "error",
    "no-self-assign": "error",
    "no-async-promise-executor": "error",
  },
}];
