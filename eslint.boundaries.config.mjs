// Small ESLint pass (ADR-0006): only what Oxlint can't run. Module boundaries + security sinks.
import tseslint from 'typescript-eslint';
import nx from '@nx/eslint-plugin';
import { defineConfig } from 'eslint/config';

export default defineConfig(
  { ignores: ['**/dist/**', '**/.nx/**', '**/test-results/**', '**/playwright-report/**', '**/node_modules/**'] },
  {
    files: ['**/*.ts'],
    languageOptions: { parser: tseslint.parser },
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
);
