import type { Config } from 'jest';
import presets from 'jest-preset-angular/presets/index.js';

const config: Config = {
  ...presets.createCjsPreset({
    tsconfig: '<rootDir>/tsconfig.spec.json',
    testEnvironment: 'jest-preset-angular/environments/jest-jsdom-env',
  }),
  setupFilesAfterEnv: ['<rootDir>/jest/jest.setup.ts'],
  clearMocks: false,
  coverageProvider: 'v8',
};

export default config;
