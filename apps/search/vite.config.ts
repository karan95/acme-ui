import { defineConfig } from 'vitest/config';

// Micro-frontend: one ESM entry that exposes mount(el). Workspace libs are bundled in.
export default defineConfig({
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'entry' },
    emptyOutDir: true,
  },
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
