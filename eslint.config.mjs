import eslint from "@eslint/js";
import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";

export default [
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: tsParser,
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: {
      // Require explicit return types on functions
      "@typescript-eslint/explicit-function-return-type": "error",

      // Allow unused vars if prefixed with _
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_" },
      ],

      // Require types where they actually matter
      "@typescript-eslint/typedef": [
        "error",
        {
          parameter: true,              
          propertyDeclaration: true,    

          variableDeclaration: false,   
          memberVariableDeclaration: true,
          variableDeclarationIgnoreFunction: true,
        },
      ],

      // CommonJS compatibility
      "@typescript-eslint/no-require-imports": "off",
      "@typescript-eslint/no-var-requires": "off",
    },
  },
];
