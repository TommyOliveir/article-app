import type { Config } from 'jest';

const config: Config = {
  rootDir: '.',
  moduleNameMapper: {
    '\\.svg$': '<rootDir>/__mocks__/svg.tsx',
    '^.+\\.svg$': 'jest-svg-transformer',
    '^.+\\.(css|less|scss)$': 'identity-obj-proxy',
    '^test(.*)$': '<rootDir>/src/test/$1',
    '^components(.*)$': '<rootDir>/src/components/$1',
    '^config(.*)$': '<rootDir>/src/config/$1',
    '^hooks(.*)$': '<rootDir>/src/hooks/$1',
    '^store(.*)$': '<rootDir>/src/store/$1',
    '^utils(.*)$': '<rootDir>/src/utils/$1',
    '^assets(.*)$': '<rootDir>/src/assets/$1',
  },
  collectCoverageFrom: ['<rootDir>/src/**/*.{js,ts,tsx,jsx}', '!**/node_modules/**', '!src/**/*.d.ts'],
  coverageReporters: ['html', 'text', 'text-summary', 'cobertura'],
  setupFilesAfterEnv: ['<rootDir>/src/test/setupTests.js'],
  testEnvironment: 'jsdom',
};

// eslint-disable-next-line import/no-default-export
export default config;
