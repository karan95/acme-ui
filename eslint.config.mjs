// Baseline lint: full ESLint + typescript-eslint + Nx module boundaries + security rules.
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import nx from '@nx/eslint-plugin';
import prettier from 'eslint-config-prettier';
import { defineConfig } from 'eslint/config';

export default defineConfig(
  { ignores: ['**/dist/**', '**/.nx/**', '**/test-results/**', '**/playwright-report/**', '**/node_modules/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: { '@nx': nx },
    rules: {
      '@nx/enforce-module-boundaries': ['error', { depConstraints: [
  { sourceTag: 'type:app', onlyDependOnLibsWithTags: ['type:lib'] },
  { sourceTag: 'type:lib', onlyDependOnLibsWithTags: ['type:lib'] },
  { sourceTag: 'trust:public', notDependOnLibsWithTags: ['access:restricted'] },
] }],
        'no-eval': 'error',
  'no-implied-eval': 'error',
  'no-new-func': 'error',
  'no-restricted-syntax': [
    'error',
    { selector: "AssignmentExpression[left.property.name='innerHTML']", message: 'Unsafe HTML sink (ADR-0006)' },
    { selector: "AssignmentExpression[left.property.name='outerHTML']", message: 'Unsafe HTML sink (ADR-0006)' },
    { selector: "CallExpression[callee.property.name='insertAdjacentHTML']", message: 'Unsafe HTML sink (ADR-0006)' },
  ],
    },
  },
  { files: ['**/*.mjs'], languageOptions: { globals: { process: 'readonly', console: 'readonly', URL: 'readonly', setTimeout: 'readonly' } } },
  prettier,
);
