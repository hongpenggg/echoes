import js from '@eslint/js';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', '.server-check', 'playwright-report', 'test-results'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { files: ['**/*.mjs'], languageOptions: { globals: globals.node } },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  { files: ['**/*.tsx'], ...jsxA11y.flatConfigs.recommended },
  { files: ['**/*.tsx', 'hooks/**'], ...reactHooks.configs.flat.recommended },
  {
    // One place for browser storage.
    files: ['components/**', 'pages/**', 'hooks/**', 'App.tsx'],
    rules: { 'no-restricted-globals': ['error', 'localStorage', 'sessionStorage'] },
  },
  {
    // The browser must never import server code.
    files: ['components/**', 'pages/**', 'hooks/**', 'services/**', 'App.tsx'],
    rules: {
      'no-restricted-imports': ['error', { patterns: ['**/server/**', '**/thinkers/guidance*'] }],
    },
  },
);
