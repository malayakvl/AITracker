// eslint.config.cjs
const js = require("@eslint/js");
const ts = require("@typescript-eslint/eslint-plugin");
const tsParser = require("@typescript-eslint/parser");
const prettierPlugin = require("eslint-plugin-prettier");
const prettierConfig = require("eslint-config-prettier");
const globals = require("globals");

module.exports = [
    js.configs.recommended,
    {
        ignores: ["node_modules/", "dist/", "*.config.js"],
    },
    {
        files: ["src/**/*.ts", "src/*.ts", "src/**/*.tsx"],
        languageOptions: {
            parser: tsParser,
            parserOptions: {
                project: "./tsconfig.json",
            },
            sourceType: "module",
            globals: {
                ...globals.browser,
                ...globals.node,
                process: "readonly",
                __dirname: "readonly",
                console: "readonly",
                require: "readonly",
            },
        },
        plugins: {
            "@typescript-eslint": ts,
            prettier: prettierPlugin,
        },
        rules: {
            "@typescript-eslint/no-unused-vars": "warn",
            "@typescript-eslint/explicit-function-return-type": "off",
            "@typescript-eslint/no-explicit-any": "warn",
            "no-unused-vars": ["error", { "argsIgnorePattern": "^_" }]
        },
    },
    prettierConfig,
];