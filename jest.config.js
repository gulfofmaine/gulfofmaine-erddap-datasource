// force timezone to UTC to allow tests to work regardless of local timezone
// generally used by snapshots, but can affect specific tests
process.env.TZ = 'UTC';

// Jest configuration provided by Grafana scaffolding
const baseConfig = require('./.config/jest.config');
const { grafanaESModules, nodeModulesToTransform } = require('./.config/jest/utils');

module.exports = {
  ...baseConfig,
  // @grafana/* 13.2+ pull in ESM-only dependencies: transform .mjs too (d3-* ship dist/*.mjs)
  // and add the ESM packages newer create-plugin scaffolding lists.
  // Drop both overrides once .config/ is updated past create-plugin 7.8.0.
  transform: {
    '^.+\\.(t|j|mj)sx?$': baseConfig.transform['^.+\\.(t|j)sx?$'],
  },
  transformIgnorePatterns: [nodeModulesToTransform([...grafanaESModules, '@react-hookz/web', '@ver0/deep-equal'])],
  coverageDirectory: 'coverage',
  coverageReporters: ['lcov', 'text'],
  reporters: process.env.CI
    ? ['default', ['jest-junit', { outputDirectory: 'coverage', outputName: 'frontend-junit.xml' }]]
    : ['default'],
};
