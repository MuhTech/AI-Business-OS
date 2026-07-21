/**
 * Shared ESLint rules — enforces docs/13-Coding-Standards.md.
 * Extended by apps/web/.eslintrc.js and apps/api/.eslintrc.js.
 */
module.exports = {
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:@typescript-eslint/recommended-requiring-type-checking",
    "prettier",
  ],
  rules: {
    // Coding Standards §3: no `any` without explicit justification
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/explicit-function-return-type": "off",
    "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    // Coding Standards §4: no swallowed errors
    "no-empty": ["error", { allowEmptyCatch: false }],
    // Coding Standards §5: no console.log in production paths (use structured logger)
    "no-console": ["warn", { allow: ["warn", "error"] }],
  },
};
