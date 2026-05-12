import js from '@eslint/js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import unusedImports from 'eslint-plugin-unused-imports';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const config = [
  {
    ignores: ['.next', 'node_modules', 'dist', 'build', 'coverage', 'types/**'],
  },

  js.configs.recommended,

  ...tseslint.configs.recommended,

  ...nextVitals,

  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },

    plugins: {
      'simple-import-sort': simpleImportSort,
      'unused-imports': unusedImports,
    },

    rules: {
      // Disable the base rule in favor of TypeScript-specific handling
      'no-unused-vars': 'off',

      // TypeScript-aware unused variables check
      // Allows variables/args starting with "_" to be intentionally unused
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],

      // Warn and auto-remove unused imports
      'unused-imports/no-unused-imports': 'warn',

      // Sort imports in a consistent and logical order
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            ['^react$', '^next', '^@?\\w'],
            ['^@/'],
            ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
            ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
            ['^.+\\.?(css)$'],
          ],
        },
      ],

      'simple-import-sort/exports': 'error',

      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
];

export default config;
