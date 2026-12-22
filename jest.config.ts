import type { Config } from 'jest';
import presets from 'jest-preset-angular/presets/index.js';

const config: Config = {
  ...presets.createCjsPreset({
    testEnvironment: 'jest-preset-angular/environments/jest-jsdom-env',
    tsconfig: '<rootDir>/tsconfig.spec.json',
  }),
  clearMocks: false,
  collectCoverageFrom: ['<rootDir>/libs/**/*.ts', '<rootDir>/src/**/*.ts', '!**/main.ts', '!**/*.(config|routes|d).ts'],
  coverageDirectory: '<rootDir>/reports/coverage/',
  coveragePathIgnorePatterns: ['/node_modules/', '__mocks__'],
  coverageProvider: 'v8',
  coverageReporters: process.env['CI'] ? ['text-summary', 'json'] : ['text-summary', 'lcov', 'json-summary'],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  passWithNoTests: true,
  setupFilesAfterEnv: ['<rootDir>/jest/jest.setup.ts'],
};

export default config;
