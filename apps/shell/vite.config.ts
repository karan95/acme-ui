import { defineConfig } from 'vitest/config';

// Host shell: loads MFEs listed in ./manifest.json. Relative base so it works under any preview prefix.
export default defineConfig({
  base: './',
  build: { emptyOutDir: true },
  // testTimeout: simulated per-test work reaches ~5.7s; Vitest's 5s default would fail it (found in the first CI run).
  test: {
    include: ['src/**/*.test.ts'],
    environment: 'node',
    testTimeout: 30_000,
    // JUnit in CI → GitLab MR test widget (SPEC-009 R-2)
    reporters: process.env.CI ? ['default', 'junit'] : ['default'],
    outputFile: { junit: 'test-results/junit.xml' },
  },
});
